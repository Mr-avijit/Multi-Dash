import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// ── SMTP Configuration ────────────────────────────────────────────────────────
// Using environment variables for security. 
// User can fill these in their .env file.
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.supabase.co',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER || 'postgres', // Supabase default
        pass: process.env.SMTP_PASS || process.env.DB_PASSWORD, // Often the same for Supabase
    },
});

// ── Types ───────────────────────────────────────────────────────────────────
interface MailOptions {
    to: string;
    subject: string;
    html: string;
}

// ── Base Send Function ──────────────────────────────────────────────────────
async function sendMail({ to, subject, html }: MailOptions) {
    try {
        const info = await transporter.sendMail({
            from: `"ResourcePen" <${process.env.SMTP_FROM || 'no-reply@resourcepen.com'}>`,
            to,
            subject,
            html,
        });
        console.log('✉️ Email sent:', info.messageId);
        return true;
    } catch (error) {
        console.error('❌ Email failed:', error);
        return false;
    }
}

// ── Professional Templates ──────────────────────────────────────────────────

/**
 * Welcome Email (Sign-up)
 */
export async function sendWelcomeEmail(email: string, name: string, userId?: string, password?: string) {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; border-radius: 0 !important; }
                .content { padding: 20px !important; }
                .details-box { padding: 15px !important; }
            }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f8fafc;">
        <div class="container" style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 0; border-radius: 24px; background-color: #ffffff; overflow: hidden; color: #1e293b; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);">
            <div style="background: linear-gradient(135deg, #CA8A04, #92400e); padding: 40px 20px; text-align: center; position: relative; overflow: hidden;">
                <div style="position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%);"></div>
                <div style="width: 72px; height: 72px; background: rgba(255,255,255,0.25); backdrop-filter: blur(10px); border-radius: 20px; display: inline-block; line-height: 72px; color: white; font-size: 36px; font-weight: 800; border: 1px solid rgba(255,255,255,0.4); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);position: relative; z-index: 1;">R</div>
                <h1 style="margin: 25px 0 0; font-size: 32px; font-weight: 900; letter-spacing: -1px; color: white; position: relative; z-index: 1;">Welcome to ResourcePen</h1>
                <p style="margin: 12px 0 0; color: rgba(255,255,255,0.9); font-size: 16px; font-weight: 500; position: relative; z-index: 1;">The new standard in analytical dashboards.</p>
            </div>
            
            <div class="content" style="padding: 40px; background: #ffffff;">
                <p style="color: #475569; font-size: 16px; line-height: 1.7; margin-bottom: 30px;">
                    Hello <strong style="color: #0f172a;">${name}</strong>,<br><br>
                    We're thrilled to have you join our community of elite professionals. ResourcePen is meticulously crafted to empower your workflow with elegance and performance.
                </p>
                
                <div class="details-box" style="background-color: #f8fafc; padding: 30px; border-radius: 16px; margin: 35px 0; border: 1px solid #e2e8f0; box-shadow: inset 0 1px 0 rgba(255,255,255,1);">
                    <h3 style="color: #CA8A04; margin-top: 0; font-size: 14px; text-transform: uppercase; letter-spacing: 2px; border-bottom: 1px solid rgba(202,138,4,0.15); padding-bottom: 10px; margin-bottom: 20px;">Your Account Credentials</h3>
                    
                    <div style="margin-bottom: 15px;">
                        <div style="color: #64748b; font-size: 12px; text-transform: uppercase; font-weight: 700; margin-bottom: 4px;">Name</div>
                        <div style="color: #1e293b; font-size: 16px; font-weight: 600;">${name}</div>
                    </div>
                    
                    <div style="margin-bottom: 15px;">
                        <div style="color: #64748b; font-size: 12px; text-transform: uppercase; font-weight: 700; margin-bottom: 4px;">User ID / Email</div>
                        <div style="color: #1e293b; font-size: 16px; font-weight: 600;">${userId || email}</div>
                    </div>
                    
                    <div style="margin-bottom: 0;">
                        <div style="color: #64748b; font-size: 12px; text-transform: uppercase; font-weight: 700; margin-bottom: 4px;">Password</div>
                        <div style="color: #1e293b; font-size: 16px; font-family: 'SF Mono', 'Fira Code', monospace; background: #f1f5f9; padding: 8px 12px; border-radius: 8px; display: inline-block; border: 1px solid #e2e8f0;">${password ? password : '••••••••'}</div>
                        <div style="color: #b45309; font-size: 11px; margin-top: 6px;">*Please change your password after your first login for security.</div>
                    </div>
                </div>
                
                <div style="text-align: center; margin: 40px 0;">
                    <a href="${process.env.APP_URL}" style="background: linear-gradient(to bottom, #f59e0b, #d97706); color: white; padding: 16px 40px; text-decoration: none; border-radius: 12px; font-weight: 800; font-size: 16px; display: inline-block; box-shadow: 0 10px 20px -5px rgba(217, 119, 6, 0.3);">Access Your Dashboard</a>
                </div>
                
                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 40px 0;">
                
                <p style="color: #94a3b8; font-size: 12px; text-align: center; line-height: 1.6;">
                    © ${new Date().getFullYear()} ResourcePen Inc. All rights reserved.<br>
                    Crafted with precision for the modern era.
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
    return sendMail({ to: email, subject: 'Welcome to ResourcePen - Your Premium Workspace Awaits', html });
}

/**
 * Login Notification (Security Alert)
 */
export async function sendLoginNotification(email: string, name: string) {
    const timestamp = new Date().toLocaleString();
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f8fafc;">
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 0; border-radius: 24px; background-color: #ffffff; border: 1px solid #e2e8f0; overflow: hidden; color: #1e293b; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);">
            <div style="background: #fef2f2; padding: 30px; border-bottom: 1px solid #fee2e2; text-align: center;">
                <div style="font-size: 32px; margin-bottom: 10px;">⚠️</div>
                <h2 style="color: #991b1b; margin: 0; font-size: 20px; font-weight: 800;">Security Notification</h2>
            </div>
            
            <div style="padding: 40px;">
                <p style="font-size: 16px; margin-bottom: 25px; color: #1e293b;">Hello <strong>${name}</strong>,</p>
                <p style="color: #475569; font-size: 15px; line-height: 1.6;">Your ResourcePen account was just accessed from a new device or browser.</p>
                
                <div style="background-color: #f8fafc; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #e2e8f0;">
                    <p style="margin: 0; color: #64748b; font-size: 14px;"><strong>Timestamp:</strong> ${timestamp}</p>
                    <p style="margin: 8px 0 0; color: #64748b; font-size: 14px;"><strong>Activity:</strong> Account Login</p>
                </div>
                
                <div style="background: #fffbeb; padding: 20px; border-radius: 12px; border: 1px solid #fef3c7; margin-bottom: 30px;">
                    <p style="color: #92400e; font-size: 14px; margin: 0; line-height: 1.5;">
                        If this was you, you can safely ignore this message. If not, please <strong>change your password immediately</strong> to protect your account.
                    </p>
                </div>
                
                <div style="text-align: center;">
                    <a href="${process.env.APP_URL}/settings" style="color: #CA8A04; text-decoration: none; font-weight: 700; font-size: 15px; border-bottom: 2px solid #CA8A04; padding-bottom: 2px;">Secure My Account →</a>
                </div>
            </div>
            
            <div style="background: #f8fafc; padding: 20px; border-top: 1px solid #e2e8f0; text-align: center;">
                <p style="color: #94a3b8; font-size: 11px; margin: 0;">© ${new Date().getFullYear()} ResourcePen Security Team</p>
            </div>
        </div>
    </body>
    </html>
    `;
    return sendMail({ to: email, subject: 'Security Alert: New Login to ResourcePen', html });
}

/**
 * Milestone Email (First Dashboard Launch)
 */
export async function sendFirstLaunchEmail(email: string, name: string, dashboardName: string) {
    const html = `
    <body style="margin: 0; padding: 20px; background-color: #f8fafc;">
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 0; border-radius: 30px; background: #ffffff; border: 1px solid #e2e8f0; overflow: hidden; color: #1e293b; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);">
            <div style="background: linear-gradient(to right, #CA8A04, #fbbf24); height: 8px;"></div>
            
            <div style="padding: 50px 40px; text-align: center;">
                <div style="font-size: 64px; margin-bottom: 20px;">🎖️</div>
                <h1 style="color: #CA8A04; margin: 0; font-size: 32px; font-weight: 900; letter-spacing: -1px;">Milestone Unlocked</h1>
                <p style="color: #64748b; font-size: 16px; margin-top: 10px;">First dashboard successfully launched</p>
                
                <div style="margin: 40px auto; padding: 30px; background: #f8fafc; border: 1px solid rgba(202, 138, 4, 0.1); border-radius: 24px; position: relative; overflow: hidden;">
                    <div style="position: absolute; top: -10px; right: -10px; opacity: 0.1; font-size: 100px;">🚀</div>
                    <h2 style="color: #1e293b; margin: 0; font-size: 24px;">${dashboardName}</h2>
                    <div style="display: inline-block; padding: 4px 12px; background: rgba(202, 138, 4, 0.1); color: #CA8A04; border-radius: 20px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-top: 10px;">Professional Access</div>
                </div>
                
                <p style="color: #475569; font-size: 15px; line-height: 1.7;">
                    Congratulations <strong>${name}</strong>! You've successfully initialized your primary analytical environment. Your journey into high-performance data visualization has officially begun.
                </p>
                
                <div style="margin-top: 50px;">
                    <a href="${process.env.APP_URL}" style="color: #CA8A04; text-decoration: none; font-weight: 700; border-bottom: 2px solid #CA8A04; padding-bottom: 5px; font-size: 15px;">Explore more dashboards</a>
                </div>
                
                <p style="margin-top: 60px; color: #94a3b8; font-size: 11px;">
                    Thank you for being part of the ResourcePen ecosystem.
                </p>
            </div>
        </div>
    </body>
    `;
    return sendMail({ to: email, subject: `Congratulations! You launched the ${dashboardName} Dashboard`, html });
}

/**
 * OTP Verification Email
 */
export async function sendOtpEmail(email: string, name: string, otp: string, type: 'register' | 'login' | 'forgot') {
    const isLogin = type === 'login';
    const isForgot = type === 'forgot';
    const subject = isForgot ? `${otp} is your ResourcePen password reset code` : isLogin ? `${otp} is your ResourcePen login code` : `${otp} is your ResourcePen verification code`;
    
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            @media only screen and (max-width: 600px) {
                .container { width: 100% !important; border-radius: 0 !important; }
                .content { padding: 30px 20px !important; }
                .otp-box { font-size: 36px !important; letter-spacing: 8px !important; }
            }
            @keyframes pulse-glow {
                0% { box-shadow: 0 0 0 0 rgba(202, 138, 4, 0.2); }
                70% { box-shadow: 0 0 0 15px rgba(202, 138, 4, 0); }
                100% { box-shadow: 0 0 0 0 rgba(202, 138, 4, 0); }
            }
            @keyframes fade-in-up {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animated-logo { animation: pulse-glow 2s infinite; }
            .animated-content { animation: fade-in-up 0.6s ease-out; }
        </style>
    </head>
    <body style="margin: 0; padding: 20px; background-color: #f8fafc;">
        <div class="container" style="font-family: 'Inter', -apple-system, sans-serif; max-width: 500px; margin: 0 auto; padding: 0; border-radius: 32px; background-color: #ffffff; overflow: hidden; color: #1e293b; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);">
            <div class="content animated-content" style="padding: 50px 40px; text-align: center;">
                <div class="animated-logo" style="width: 56px; height: 56px; background: linear-gradient(135deg, #fbbf24, #d97706); border-radius: 16px; display: inline-block; line-height: 56px; color: white; font-size: 28px; font-weight: 900; margin-bottom: 30px; box-shadow: 0 10px 20px -5px rgba(217,119,6,0.2);">R</div>
                
                <h1 style="font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; color: #0f172a;">${isForgot ? 'Reset Your Password' : isLogin ? 'Secure Your Login' : 'Verify Your Account'}</h1>
                <p style="color: #64748b; font-size: 15px; margin-top: 15px; line-height: 1.6;">
                    Hello <strong style="color: #0f172a;">${name}</strong>, use the exclusive access code below to ${isForgot ? 'securely reset your password' : isLogin ? 'securely sign in' : 'finalize your account setup'} on ResourcePen.
                </p>
                
                <div style="margin: 40px 0; background-color: #f8fafc; padding: 35px 20px; border-radius: 20px; border: 1px solid rgba(202,138,4,0.1); box-shadow: inset 0 2px 10px rgba(0,0,0,0.02);">
                    <div class="otp-box" style="font-family: 'SF Mono', 'Fira Code', monospace; font-size: 44px; font-weight: 900; color: #CA8A04; letter-spacing: 12px; margin-left: 12px;">${otp}</div>
                </div>
                
                <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 40px;">
                    <span style="background: #f1f5f9; padding: 6px 16px; border-radius: 20px; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; border: 1px solid #e2e8f0;">⏳ Valid for 10 minutes</span>
                </div>
                
                <div style="background: rgba(202, 138, 4, 0.03); padding: 20px; border-radius: 16px; border: 1px solid rgba(202, 138, 4, 0.1); margin-bottom: 30px; text-align: left; border-left: 4px solid #CA8A04;">
                    <p style="color: #92400e; font-size: 13px; margin: 0; line-height: 1.6;">
                        <strong style="color: #b45309;">Security Reminder:</strong> Never disclose this code. Our security team will never contact you to request it.
                    </p>
                </div>
                
                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 40px 0;">
                
                <p style="color: #94a3b8; font-size: 12px; line-height: 1.6;">
                    This email was sent to ${email} as part of our advanced security protocol.<br>
                    If you did not initiate this request, please contact our support immediately.
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
    return sendMail({ to: email, subject, html });
}
