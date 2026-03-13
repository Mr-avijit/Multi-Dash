import { Router, Request, Response } from 'express';
import axios from 'axios';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import sql from '../db.js';
import { uploadToS3 } from '../storage.js';
import { sendWelcomeEmail, sendLoginNotification, sendOtpEmail } from '../mail.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'resourcepen-fallback-secret';

// ── Encryption Helpers (AES-256-GCM) ──────────────────────────────────────────
const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 16;
const SALT_LENGTH = 64;

export function encrypt(text: string): string {
    const iv = crypto.randomBytes(IV_LENGTH);
    const salt = crypto.randomBytes(SALT_LENGTH);
    const key = crypto.pbkdf2Sync(JWT_SECRET, salt, 100000, 32, 'sha256');
    const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
    const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([salt, iv, tag, encrypted]).toString('base64');
}

export function decrypt(cipherText: string): string {
    const data = Buffer.from(cipherText, 'base64');
    const salt = data.subarray(0, SALT_LENGTH);
    const iv = data.subarray(SALT_LENGTH, SALT_LENGTH + IV_LENGTH);
    const tag = data.subarray(SALT_LENGTH + IV_LENGTH, SALT_LENGTH + IV_LENGTH + 16);
    const encrypted = data.subarray(SALT_LENGTH + IV_LENGTH + 16);
    const key = crypto.pbkdf2Sync(JWT_SECRET, salt, 100000, 32, 'sha256');
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(tag);
    return decipher.update(encrypted) + decipher.final('utf8');
}
const TOKEN_EXPIRY = '7d';

// ── Helpers ───────────────────────────────────────────────────────────────────
function signToken(user: { id: number; email: string; role: string }) {
    return jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
        expiresIn: TOKEN_EXPIRY,
    });
}

const generateUniqueId = () => {
    return crypto.randomBytes(4).toString('hex').toUpperCase(); // 8 chars
};

const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString(); // 6 digits
};

const OTP_EXPIRY_MINUTES = 10;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;

// ── Rate Limiting ─────────────────────────────────────────────────────────────
const loginRateLimits = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const MAX_LOGIN_ATTEMPTS = 20; // Per IP

const authRateLimiter = (req: Request, res: Response, next: any) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const limit = loginRateLimits.get(ip);

    if (limit && now < limit.resetAt) {
        if (limit.count >= MAX_LOGIN_ATTEMPTS) {
            const wait = Math.ceil((limit.resetAt - now) / 60000);
            return res.status(429).json({ error: `Too many requests. Please try again in ${wait} minutes.` });
        }
        limit.count++;
    } else {
        loginRateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    }
    next();
};

// ── POST /api/auth/register ───────────────────────────────────────────────────
router.post('/register', authRateLimiter, async (req: Request, res: Response) => {
    try {
        const { name, email, password, gender = 'other' } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email and password are required' });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }

        // Check if email already exists
        const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
        if (existing.length > 0) {
            return res.status(409).json({ error: 'Email already registered' });
        }

        const password_hash = await bcrypt.hash(password, 12);
        const encrypted_password = encrypt(password);
        const uniqued_id = generateUniqueId();
        const otp = generateOtp();
        const otp_expiry = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60000);

        // Generate gender-specific avatar
        const avatarStyle = gender === 'female' ? 'lorelei' : gender === 'male' ? 'adventurer-neutral' : 'micah';
        const generatedAvatar = `https://api.dicebear.com/7.x/${avatarStyle}/svg?seed=${encodeURIComponent(name)}`;

        await sql`
            INSERT INTO users (name, email, password_hash, encrypted_password, role, gender, avatar, uniqued_id, status, otp_code, otp_expiry, auth_method)
            VALUES (${name}, ${email}, ${password_hash}, ${encrypted_password}, 'Premium User', ${gender}, ${generatedAvatar}, ${uniqued_id}, 'pending', ${otp}, ${otp_expiry}, 'email')
        `;

        // Send verification email
        await sendOtpEmail(email, name, otp, 'register');

        return res.status(201).json({
            message: 'Registration successful. Please verify your email with the OTP sent.',
            email,
            otp_expiry: otp_expiry.toISOString()
        });
    } catch (err: any) {
        console.error('Register error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── GET /api/auth/github (Redirect to GitHub) ────────────────────────────────
// ── GET /api/auth/github (Redirect to GitHub) ────────────────────────────────
router.get('/github', (req: Request, res: Response) => {
    const { mode = 'signin', current_user_id } = req.query;
    const rootUrl = 'https://github.com/login/oauth/authorize';
    
    // For linking, we combine mode and user id in state
    const stateValue = current_user_id ? `${mode}:${current_user_id}` : (mode as string);
    
    const options = {
        client_id: process.env.GITHUB_CLIENT_ID as string,
        redirect_uri: `${process.env.APP_URL}/api/auth/github/callback`,
        scope: 'user:email',
        state: stateValue,
    };
    const qs = new URLSearchParams(options);
    return res.redirect(`${rootUrl}?${qs.toString()}`);
});

// ── GET /api/auth/github/callback ─────────────────────────────────────────────
router.get('/github/callback', async (req: Request, res: Response) => {
    const { code } = req.query;

    if (!code) {
        return res.status(400).json({ error: 'Authorization code not provided' });
    }

    try {
        // Exchange code for token
        const tokenResponse = await axios.post(
            'https://github.com/login/oauth/access_token',
            {
                client_id: process.env.GITHUB_CLIENT_ID,
                client_secret: process.env.GITHUB_CLIENT_SECRET,
                code,
            },
            {
                headers: {
                    Accept: 'application/json',
                },
            }
        );

        const { access_token } = tokenResponse.data;

        if (!access_token) {
            return res.status(401).json({ error: 'Failed to obtain access token' });
        }

        // Fetch user info
        const userResponse = await axios.get('https://api.github.com/user', {
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });

        const githubUser = userResponse.data;
        const stateStr = (req.query.state as string) || 'signin';
        const [mode, linkUserId] = stateStr.split(':');

        const emailResponse = await axios.get('https://api.github.com/user/emails', {
            headers: { Authorization: `Bearer ${access_token}` },
        });

        const primaryEmail = emailResponse.data.find((e: any) => e.primary && e.verified)?.email || emailResponse.data[0]?.email;

        if (!primaryEmail) {
            return res.status(400).json({ error: 'No verified email found on GitHub account' });
        }

        // Link mode: Update existing user if found
        if (mode === 'link' && linkUserId) {
            const [targetUser] = await sql`SELECT id FROM users WHERE id = ${linkUserId}`;
            if (!targetUser) return res.redirect(`${process.env.APP_URL}/auth?error=link_failed`);
            
            await sql`
                UPDATE users 
                SET auth_method = 'github', github_url = ${githubUser.html_url}
                WHERE id = ${linkUserId}
            `;
            
            const [updatedUser] = await sql`SELECT id, email, role FROM users WHERE id = ${linkUserId}`;
            const token = signToken(updatedUser as any);
            return res.redirect(`${process.env.APP_URL}/auth?token=${token}&linked=true`);
        }

        // Standard flow
        let [user] = await sql`SELECT * FROM users WHERE email = ${primaryEmail}`;

        if (!user) {
            if (mode === 'signin') {
                return res.redirect(`${process.env.APP_URL}/auth?error=account_not_found`);
            }
            
            // Create user for signup mode
            const uniqued_id = generateUniqueId();
            const placeholderPassword = crypto.randomBytes(16).toString('hex');
            const password_hash = await bcrypt.hash(placeholderPassword, 12);
            const encrypted_password = encrypt(placeholderPassword);
            
            // Default avatar if none from github
            const avatar = githubUser.avatar_url || `https://api.dicebear.com/7.x/micah/svg?seed=${encodeURIComponent(githubUser.name || githubUser.login)}`;

            [user] = await sql`
                INSERT INTO users (name, email, password_hash, encrypted_password, role, gender, avatar, uniqued_id, status, github_url, auth_method)
                VALUES (${githubUser.name || githubUser.login}, ${primaryEmail}, ${password_hash}, ${encrypted_password}, 'Premium User', 'other', ${avatar}, ${uniqued_id}, 'active', ${githubUser.html_url}, 'github')
                RETURNING *
            `;
            
            await sendWelcomeEmail(user.email, user.name, user.uniqued_id, placeholderPassword);
        } else {
            // User exists
            if (mode === 'signup') {
                return res.redirect(`${process.env.APP_URL}/auth?error=user_exists`);
            }
            
            if (user.status === 'suspended') {
                 return res.status(403).json({ error: 'Account suspended' });
            } else if (user.status === 'pending') {
                 await sql`UPDATE users SET status = 'active' WHERE id = ${user.id}`;
            }
        }

        // Sign token
        const token = signToken(user as any);

        // Record history
        await sql`INSERT INTO login_history (user_id) VALUES (${user.id})`;

        // Redirect back to frontend with token
        return res.redirect(`${process.env.APP_URL}/auth?token=${token}`);

    } catch (err: any) {
        console.error('GitHub OAuth error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── GET /api/auth/google (Redirect to Google) ───────────────────────────────
router.get('/google', (req: Request, res: Response) => {
    const { mode = 'signin', current_user_id } = req.query;
    const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
    
    const stateValue = current_user_id ? `${mode}:${current_user_id}` : (mode as string);
    
    const options = {
        redirect_uri: `${process.env.APP_URL}/api/auth/google/callback`,
        client_id: process.env.GOOGLE_CLIENT_ID as string,
        access_type: 'offline',
        response_type: 'code',
        prompt: 'consent',
        scope: [
            'https://www.googleapis.com/auth/userinfo.profile',
            'https://www.googleapis.com/auth/userinfo.email',
        ].join(' '),
        state: stateValue,
    };
    const qs = new URLSearchParams(options);
    return res.redirect(`${rootUrl}?${qs.toString()}`);
});

// ── GET /api/auth/google/callback ───────────────────────────────────────────
router.get('/google/callback', async (req: Request, res: Response) => {
    const { code, state } = req.query;

    if (!code) {
        return res.status(400).json({ error: 'Authorization code not provided' });
    }

    try {
        // Exchange code for tokens
        const tokenResponse = await axios.post('https://oauth2.googleapis.com/token', {
            code,
            client_id: process.env.GOOGLE_CLIENT_ID,
            client_secret: process.env.GOOGLE_CLIENT_SECRET,
            redirect_uri: `${process.env.APP_URL}/api/auth/google/callback`,
            grant_type: 'authorization_code',
        });

        const { access_token } = tokenResponse.data;

        if (!access_token) {
            return res.status(401).json({ error: 'Failed to obtain access token' });
        }

        // Fetch user info from Google
        const userResponse = await axios.get('https://www.googleapis.com/oauth2/v2/userinfo', {
            headers: {
                Authorization: `Bearer ${access_token}`,
            },
        });

        const googleUser = userResponse.data;
        const email = googleUser.email;
        const stateStr = (state as string) || 'signin';
        const [mode, linkUserId] = stateStr.split(':');

        if (!email) {
            return res.status(400).json({ error: 'No email found on Google account' });
        }

        // Link mode: Update existing user if found
        if (mode === 'link' && linkUserId) {
            const [targetUser] = await sql`SELECT id FROM users WHERE id = ${linkUserId}`;
            if (!targetUser) return res.redirect(`${process.env.APP_URL}/settings?error=link_failed`);
            
            await sql`
                UPDATE users 
                SET auth_method = 'google'
                WHERE id = ${linkUserId}
            `;
            
            // Re-fetch updated user for token
            const [updatedUser] = await sql`SELECT id, email, role FROM users WHERE id = ${linkUserId}`;
            const token = signToken(updatedUser as any);
            return res.redirect(`${process.env.APP_URL}/settings?token=${token}&linked=true`);
        }

        // Standard flow
        let [user] = await sql`SELECT * FROM users WHERE email = ${email}`;

        if (!user) {
            if (mode === 'signin') {
                return res.redirect(`${process.env.APP_URL}/auth?error=account_not_found`);
            }
            
            // Create user
            const uniqued_id = generateUniqueId();
            const placeholderPassword = crypto.randomBytes(16).toString('hex');
            const password_hash = await bcrypt.hash(placeholderPassword, 12);
            const encrypted_password = encrypt(placeholderPassword);
            
            const avatar = googleUser.picture || `https://api.dicebear.com/7.x/micah/svg?seed=${encodeURIComponent(googleUser.name)}`;

            [user] = await sql`
                INSERT INTO users (name, email, password_hash, encrypted_password, role, gender, avatar, uniqued_id, status, auth_method)
                VALUES (${googleUser.name}, ${email}, ${password_hash}, ${encrypted_password}, 'Premium User', 'other', ${avatar}, ${uniqued_id}, 'active', 'google')
                RETURNING *
            `;
            
            await sendWelcomeEmail(user.email, user.name, user.uniqued_id, placeholderPassword);
        } else {
            if (mode === 'signup') {
                return res.redirect(`${process.env.APP_URL}/auth?error=user_exists`);
            }
            
            if (user.status === 'suspended') {
                 return res.status(403).json({ error: 'Account suspended' });
            } else if (user.status === 'pending') {
                 await sql`UPDATE users SET status = 'active' WHERE id = ${user.id}`;
            }
        }

        const token = signToken(user as any);
        await sql`INSERT INTO login_history (user_id) VALUES (${user.id})`;

        return res.redirect(`${process.env.APP_URL}/auth?token=${token}`);

    } catch (err: any) {
        console.error('Google OAuth error:', err.response?.data || err.message);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── POST /api/auth/login ─────────────────────────────────────────────────────
router.post('/login', authRateLimiter, async (req: Request, res: Response) => {
    try {
        const { identifier, email, password } = req.body;
        const loginValue = identifier || email;

        if (!loginValue || !password) {
            return res.status(400).json({ error: 'Identifier and password are required' });
        }

        const [user] = await sql`
            SELECT id, name, email, password_hash, status, failed_attempts, locked_until
            FROM users
            WHERE email = ${loginValue} OR uniqued_id = ${loginValue}
        `;

        if (!user) {
            return res.status(404).json({ error: 'Account not found. Please check your Email or User ID.' });
        }

        // Check suspension
        if (user.status === 'suspended') {
            return res.status(403).json({ error: 'Your account has been suspended. Please contact support.' });
        }

        // Check lockout
        if (user.locked_until && new Date(user.locked_until) > new Date()) {
            const minutesLeft = Math.ceil((new Date(user.locked_until).getTime() - Date.now()) / 60000);
            return res.status(423).json({ error: `Account locked due to multiple failed attempts. Try again in ${minutesLeft} minutes.` });
        }

        const valid = await bcrypt.compare(password, user.password_hash);
        if (!valid) {
            const attempts = user.failed_attempts + 1;
            if (attempts >= MAX_FAILED_ATTEMPTS) {
                const lockout = new Date(Date.now() + LOCKOUT_MINUTES * 60000);
                await sql`UPDATE users SET failed_attempts = 0, locked_until = ${lockout} WHERE id = ${user.id}`;
                return res.status(423).json({ error: `Account locked for 15 minutes due to too many failed attempts.` });
            } else {
                await sql`UPDATE users SET failed_attempts = ${attempts} WHERE id = ${user.id}`;
                return res.status(401).json({ error: `Incorrect password. You have ${MAX_FAILED_ATTEMPTS - attempts} attempts remaining.` });
            }
        }

        // Password is correct, now multi-step OTP
        const otp = generateOtp();
        const otp_expiry = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60000);
        await sql`UPDATE users SET otp_code = ${otp}, otp_expiry = ${otp_expiry} WHERE id = ${user.id}`;

        await sendOtpEmail(user.email, user.name, otp, 'login');

        return res.json({
            message: 'Authentication successful. Please enter the OTP sent to your email.',
            otp_required: true,
            email: user.email,
            otp_expiry: otp_expiry.toISOString()
        });
    } catch (err: any) {
        console.error('Login error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── POST /api/auth/login-otp (Request OTP Only) ──────────────────────────────
router.post('/login-otp', authRateLimiter, async (req: Request, res: Response) => {
    try {
        const { identifier } = req.body;
        if (!identifier) return res.status(400).json({ error: 'Identifier is required' });

        const [user] = await sql`
            SELECT id, name, email, status, locked_until 
            FROM users 
            WHERE email = ${identifier} OR uniqued_id = ${identifier}
        `;

        if (!user) {
            return res.status(404).json({ error: 'No account found with that identifier.' });
        }

        if (user.status === 'suspended') {
            return res.status(403).json({ error: 'Account suspended.' });
        }

        if (user.locked_until && new Date(user.locked_until) > new Date()) {
            return res.status(423).json({ error: 'Account locked.' });
        }

        const otp = generateOtp();
        const otp_expiry = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60000);
        await sql`UPDATE users SET otp_code = ${otp}, otp_expiry = ${otp_expiry} WHERE id = ${user.id}`;

        await sendOtpEmail(user.email, user.name, otp, 'login');

        return res.json({
            message: 'Login code sent to your registered email.',
            email: user.email,
            otp_expiry: otp_expiry.toISOString()
        });
    } catch (err: any) {
        console.error('Login OTP request error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── POST /api/auth/verify-otp ──────────────────────────────────────────────────
router.post('/verify-otp', async (req: Request, res: Response) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ error: 'Email and OTP are required' });
        }

        const [user] = await sql`
            SELECT id, name, email, status, otp_code, otp_expiry, role, gender, avatar, bio, company, location, skills, website, github_url, dribbble_url, linkedin_url, dark_mode, accent_color, border_radius, animation_mode, toast_position, toast_style, uniqued_id, created_at, encrypted_password, auth_method
            FROM users
            WHERE email = ${email}
        `;

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Check lockout
        if (user.locked_until && new Date(user.locked_until) > new Date()) {
            return res.status(423).json({ error: 'Account is currently locked.' });
        }

        if (user.otp_code !== otp || new Date(user.otp_expiry) < new Date()) {
            const attempts = user.failed_attempts + 1;
            if (attempts >= MAX_FAILED_ATTEMPTS) {
                const lockout = new Date(Date.now() + LOCKOUT_MINUTES * 60000);
                await sql`UPDATE users SET failed_attempts = 0, locked_until = ${lockout}, otp_code = NULL WHERE id = ${user.id}`;
                return res.status(423).json({ error: 'Incorrect OTP multiple times. Account locked for 15 minutes.' });
            } else {
                await sql`UPDATE users SET failed_attempts = ${attempts} WHERE id = ${user.id}`;
                return res.status(401).json({ error: 'Invalid or expired OTP.' });
            }
        }

        // SUCCESS
        const is_new_user = user.status === 'pending';
        await sql`UPDATE users SET status = 'active', failed_attempts = 0, locked_until = NULL, otp_code = NULL, otp_expiry = NULL WHERE id = ${user.id}`;

        const token = signToken(user as any);

        // Record history
        await sql`INSERT INTO login_history (user_id) VALUES (${user.id})`;

        // Trigger welcome email only if it was registration check
        if (is_new_user) {
             const realPassword = user.encrypted_password ? decrypt(user.encrypted_password) : '';
             await sendWelcomeEmail(user.email, user.name, user.uniqued_id, realPassword);
        }

        const userData = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            gender: user.gender,
            avatar: user.avatar || `https://api.dicebear.com/7.x/${user.gender === 'female' ? 'lorelei' : user.gender === 'male' ? 'adventurer-neutral' : 'micah'}/svg?seed=${encodeURIComponent(user.name)}`,
            bio: user.bio,
            company: user.company,
            location: user.location,
            skills: user.skills || '',
            website: user.website || '',
            github_url: user.github_url || '',
            dribbble_url: user.dribbble_url || '',
            linkedin_url: user.linkedin_url || '',
            dark_mode: user.dark_mode,
            accent_color: user.accent_color,
            border_radius: user.border_radius,
            animation_mode: user.animation_mode,
            toast_position: user.toast_position,
            toast_style: user.toast_style,
            uniqued_id: user.uniqued_id,
            joined: new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
            db_pass: user.encrypted_password ? decrypt(user.encrypted_password) : '',
            auth_method: user.auth_method || 'email'
        };

        return res.json({
            token,
            user: userData,
            is_new_user
        });

    } catch (err: any) {
        console.error('Verify OTP error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── POST /api/auth/forgot-password ──────────────────────────────────────────
router.post('/forgot-password', async (req: Request, res: Response) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        const [user] = await sql`SELECT id, name FROM users WHERE email = ${email}`;
        if (!user) {
            // Generic message for security
            return res.json({ message: 'If an account exists, a reset code has been sent.' });
        }

        const otp = generateOtp();
        const otp_expiry = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60000);
        await sql`UPDATE users SET otp_code = ${otp}, otp_expiry = ${otp_expiry} WHERE id = ${user.id}`;

        await sendOtpEmail(email, user.name, otp, 'forgot');

        return res.json({ 
            message: 'Reset code sent successfully.',
            email,
            otp_expiry: otp_expiry.toISOString()
        });
    } catch (err: any) {
        console.error('Forgot password error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── POST /api/auth/reset-password ─────────────────────────────────────────────
router.post('/reset-password', async (req: Request, res: Response) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword) {
            return res.status(400).json({ error: 'Email, OTP and new password are required' });
        }

        const [user] = await sql`SELECT id, name, otp_code, otp_expiry FROM users WHERE email = ${email}`;
        if (!user || user.otp_code !== otp || new Date(user.otp_expiry) < new Date()) {
            return res.status(401).json({ error: 'Invalid or expired reset code' });
        }

        const password_hash = await bcrypt.hash(newPassword, 12);
        const encrypted_password = encrypt(newPassword);

        await sql`
            UPDATE users 
            SET 
                password_hash = ${password_hash}, 
                encrypted_password = ${encrypted_password},
                otp_code = NULL,
                otp_expiry = NULL,
                status = 'active',
                failed_attempts = 0,
                locked_until = NULL,
                updated_at = now()
            WHERE id = ${user.id}
        `;

        return res.json({ message: 'Password reset successful. You can now log in.' });
    } catch (err: any) {
        console.error('Reset password error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── POST /api/auth/resend-otp ──────────────────────────────────────────────────
router.post('/resend-otp', async (req: Request, res: Response) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        const [user] = await sql`SELECT id, name, status FROM users WHERE email = ${email}`;
        if (!user) return res.status(404).json({ error: 'User not found' });

        const otp = generateOtp();
        const otp_expiry = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60000);
        await sql`UPDATE users SET otp_code = ${otp}, otp_expiry = ${otp_expiry} WHERE id = ${user.id}`;

        await sendOtpEmail(email, user.name, otp, user.status === 'pending' ? 'register' : 'login');

        return res.json({
            message: 'New OTP sent to your email.',
            otp_expiry: otp_expiry.toISOString()
        });
    } catch (err: any) {
        console.error('Resend OTP error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── GET /api/auth/me ──────────────────────────────────────────────────────────
router.get('/me', async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.slice(7);
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number };

        const [user] = await sql`
      SELECT id, name, email, encrypted_password, role, gender, avatar, cover_photo, banner_theme, bio, company, location, skills, website, github_url, dribbble_url, linkedin_url, dark_mode, accent_color, border_radius, animation_mode, toast_position, toast_style, uniqued_id, created_at, auth_method
      FROM users
      WHERE id = ${decoded.id}
    `;

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                gender: user.gender,
                avatar: user.avatar || `https://api.dicebear.com/7.x/${user.gender === 'female' ? 'lorelei' : user.gender === 'male' ? 'adventurer-neutral' : 'micah'}/svg?seed=${encodeURIComponent(user.name)}`,
                cover_photo: user.cover_photo || '',
                banner_theme: user.banner_theme || 'default',
                bio: user.bio,
                company: user.company,
                location: user.location,
                skills: user.skills || '',
                website: user.website || '',
                github_url: user.github_url || '',
                dribbble_url: user.dribbble_url || '',
                linkedin_url: user.linkedin_url || '',
                dark_mode: user.dark_mode,
                accent_color: user.accent_color,
                border_radius: user.border_radius,
                animation_mode: user.animation_mode,
                toast_position: user.toast_position,
                toast_style: user.toast_style,
                uniqued_id: user.uniqued_id,
                joined: new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
                db_pass: user.encrypted_password ? decrypt(user.encrypted_password) : '',
                auth_method: user.auth_method || 'email'
            },
        });
    } catch (err: any) {
        if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }
        console.error('Me error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── PUT /api/auth/profile ─────────────────────────────────────────────────────
router.put('/profile', async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.slice(7);
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number };

        const {
            name, gender, bio, company, location, skills, website, github_url, dribbble_url, linkedin_url,
            avatar, cover_photo, banner_theme, dark_mode, accent_color, border_radius, animation_mode,
            toast_position, toast_style, auth_method, password
        } = req.body;

        let avatarUrl = avatar;
        let coverPhotoUrl = cover_photo;

        if (avatar && avatar.startsWith('data:image')) {
            avatarUrl = await uploadToS3(avatar, `avatar-${decoded.id}-${Date.now()}.png`);
        }

        if (cover_photo && cover_photo.startsWith('data:image')) {
            coverPhotoUrl = await uploadToS3(cover_photo, `cover-${decoded.id}-${Date.now()}.png`);
        }

        let password_hash = undefined;
        let encrypted_password = undefined;
        if (password) {
            password_hash = await bcrypt.hash(password, 12);
            encrypted_password = encrypt(password);
        }

        const [user] = await sql`
            UPDATE users
            SET
                name = ${name ?? sql`name`},
                gender = ${gender ?? sql`gender`},
                avatar = ${avatarUrl ?? sql`avatar`},
                cover_photo = ${coverPhotoUrl ?? sql`cover_photo`},
                bio = ${bio ?? sql`bio`},
                company = ${company ?? sql`company`},
                location = ${location ?? sql`location`},
                skills = ${skills ?? sql`skills`},
                website = ${website ?? sql`website`},
                github_url = ${github_url ?? sql`github_url`},
                dribbble_url = ${dribbble_url ?? sql`dribbble_url`},
                linkedin_url = ${linkedin_url ?? sql`linkedin_url`},
                banner_theme = ${banner_theme ?? sql`banner_theme`},
                dark_mode = ${dark_mode !== undefined ? dark_mode : sql`dark_mode`},
                accent_color = ${accent_color ?? sql`accent_color`},
                border_radius = ${border_radius ?? sql`border_radius`},
                animation_mode = ${animation_mode ?? sql`animation_mode`},
                toast_position = ${toast_position ?? sql`toast_position`},
                toast_style = ${toast_style ?? sql`toast_style`},
                auth_method = ${auth_method ?? sql`auth_method`},
                password_hash = ${password_hash ?? sql`password_hash`},
                encrypted_password = ${encrypted_password ?? sql`encrypted_password`},
                updated_at = now()
            WHERE id = ${decoded.id}
            RETURNING id, name, email, role, gender, avatar, cover_photo, banner_theme, bio, company, location, skills, website, github_url, dribbble_url, linkedin_url, dark_mode, accent_color, border_radius, animation_mode, toast_position, toast_style, uniqued_id, created_at, auth_method, encrypted_password
        `;

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json({
            message: 'Profile updated successfully',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                gender: user.gender,
                avatar: user.avatar || `https://api.dicebear.com/7.x/${user.gender === 'female' ? 'lorelei' : user.gender === 'male' ? 'adventurer-neutral' : 'micah'}/svg?seed=${encodeURIComponent(user.name)}`,
                cover_photo: user.cover_photo || '',
                banner_theme: user.banner_theme || 'default',
                bio: user.bio,
                company: user.company,
                location: user.location,
                skills: user.skills || '',
                website: user.website || '',
                github_url: user.github_url || '',
                dribbble_url: user.dribbble_url || '',
                linkedin_url: user.linkedin_url || '',
                dark_mode: user.dark_mode,
                accent_color: user.accent_color,
                border_radius: user.border_radius,
                animation_mode: user.animation_mode,
                toast_position: user.toast_position,
                toast_style: user.toast_style,
                uniqued_id: user.uniqued_id,
                joined: new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
                auth_method: user.auth_method || 'email',
                db_pass: user.encrypted_password ? decrypt(user.encrypted_password) : ''
            },
        });
    } catch (err: any) {
        console.error('Update Profile error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── DELETE /api/auth/profile ──────────────────────────────────────────────────
router.delete('/profile', async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.slice(7);
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number };

        const result = await sql`
            DELETE FROM users
            WHERE id = ${decoded.id}
            RETURNING id
        `;

        if (result.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json({ message: 'Account deleted successfully' });
    } catch (err: any) {
        console.error('Delete Profile error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── PUT /api/auth/password ────────────────────────────────────────────────────
router.put('/password', async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.slice(7);
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number };

        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: 'Current and new passwords are required' });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ error: 'New password must be at least 6 characters' });
        }

        const [user] = await sql`
            SELECT id, password_hash
            FROM users
            WHERE id = ${decoded.id}
        `;

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const valid = await bcrypt.compare(currentPassword, user.password_hash);
        if (!valid) {
            return res.status(401).json({ error: 'Incorrect current password' });
        }

        const new_password_hash = await bcrypt.hash(newPassword, 12);
        const new_encrypted_password = encrypt(newPassword);

        await sql`
            UPDATE users
            SET 
                password_hash = ${new_password_hash},
                encrypted_password = ${new_encrypted_password},
                updated_at = now()
            WHERE id = ${decoded.id}
        `;

        return res.json({ message: 'Password updated successfully' });
    } catch (err: any) {
        console.error('Update Password error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── GET /api/auth/login-history ──────────────────────────────────────────────
router.get('/login-history', async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.slice(7);
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number };

        const year = typeof req.query.year === 'string' ? parseInt(req.query.year, 10) : undefined;
        let query;

        if (year && !isNaN(year)) {
            query = sql`
                SELECT login_at::date as date, count(*)::int as count
                FROM login_history
                WHERE user_id = ${decoded.id} AND EXTRACT(YEAR FROM login_at) = ${year}
                GROUP BY date
                ORDER BY date ASC
            `;
        } else {
            query = sql`
                SELECT login_at::date as date, count(*)::int as count
                FROM login_history
                WHERE user_id = ${decoded.id}
                GROUP BY date
                ORDER BY date ASC
            `;
        }

        const history = await query;
        return res.json(history);
    } catch (err: any) {
        console.error('Login history error:', err);
        return res.status(500).json({ error: err.message || 'Internal server error' });
    }
});

// ── GET /api/auth/login-history-details ──────────────────────────────────────
router.get('/login-history-details', async (req: Request, res: Response) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const token = authHeader.slice(7);
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number };

        const history = await sql`
            SELECT id, login_at
            FROM login_history
            WHERE user_id = ${decoded.id}
            ORDER BY login_at DESC
            LIMIT 50
        `;
        return res.json(history);
    } catch (err: any) {
        console.error('Login history details error:', err);
        return res.status(500).json({ error: err.message || 'Internal server error' });
    }
});

export default router;
