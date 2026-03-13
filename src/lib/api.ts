const API_BASE = '/api';

// ── Token management ──────────────────────────────────────────────────────────
export function getToken(): string | null {
    return localStorage.getItem('auth_token');
}

export function setToken(token: string) {
    localStorage.setItem('auth_token', token);
}

export function removeToken() {
    localStorage.removeItem('auth_token');
}

export function getUser(): UserData | null {
    try {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch {
        return null;
    }
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function authHeaders(): HeadersInit {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

async function handleResponse<T>(res: Response): Promise<T> {
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data as T;
}

// ── Auth Types ────────────────────────────────────────────────────────────────
export interface UserData {
    id: number;
    name: string;
    email: string;
    role: string;
    avatar: string;
    cover_photo: string;
    banner_theme: string;
    bio: string;
    company: string;
    location: string;
    gender: string;
    skills: string;
    website: string;
    github_url: string;
    dribbble_url: string;
    linkedin_url: string;
    joined: string;
    dark_mode: boolean;
    accent_color: string;
    border_radius: string;
    animation_mode: string;
    toast_position: string;
    toast_style: string;
    uniqued_id: string;
    db_pass?: string;
    auth_method?: 'email' | 'google' | 'github';
}

interface AuthResponse {
    token?: string;
    user?: UserData;
    otp_required?: boolean;
    otp_expiry?: string;
    message?: string;
    email?: string;
    is_new_user?: boolean;
}

interface MeResponse {
    user: UserData;
}

interface ProfileUpdateResponse {
    message: string;
    user: UserData;
}

// ── Auth API ──────────────────────────────────────────────────────────────────
export async function apiRegister(name: string, email: string, password: string, gender: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, gender }),
    });
    const data = await handleResponse<AuthResponse>(res);
    sessionStorage.setItem('current_session_pass', password);
    return data;
}

export async function apiLogin(identifier: string, password: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
    });
    const data = await handleResponse<AuthResponse>(res);
    if (data.token && data.user) {
        setToken(data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    sessionStorage.setItem('current_session_pass', password);
    return data;
}

export async function apiLoginOtp(identifier: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/login-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier }),
    });
    return handleResponse<AuthResponse>(res);
}

export async function apiVerifyOtp(email: string, otp: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
    });
    const data = await handleResponse<AuthResponse>(res);
    if (data.token && data.user) {
        setToken(data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
}

export async function apiForgotPassword(email: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
    });
    return handleResponse<AuthResponse>(res);
}

export async function apiResetPassword(email: string, otp: string, newPassword: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
    });
    const data = await handleResponse<AuthResponse>(res);
    // After reset, we might not have a token yet, user needs to login
    return data;
}

export async function apiResendOtp(email: string): Promise<{ message: string; otp_expiry: string }> {
    const res = await fetch(`${API_BASE}/auth/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
    });
    return handleResponse<{ message: string; otp_expiry: string }>(res);
}

export async function apiGetMe(): Promise<UserData | null> {
    const token = getToken();
    if (!token) return null;

    try {
        const res = await fetch(`${API_BASE}/auth/me`, {
            headers: authHeaders(),
        });
        if (!res.ok) {
            removeToken();
            localStorage.removeItem('user');
            return null;
        }
        const data = await res.json() as MeResponse;
        localStorage.setItem('user', JSON.stringify(data.user));
        return data.user;
    } catch {
        return null;
    }
}

export async function apiUpdateProfile(profileData: any): Promise<ProfileUpdateResponse> {
    const res = await fetch(`${API_BASE}/auth/profile`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify(profileData),
    });
    const data = await handleResponse<ProfileUpdateResponse>(res);
    // Update local user data but keep same token
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
}

export async function apiGetLoginHistory(year?: number): Promise<{ date: string; count: number }[]> {
    const url = year ? `${API_BASE}/auth/login-history?year=${year}` : `${API_BASE}/auth/login-history`;
    const res = await fetch(url, { headers: authHeaders() });
    return handleResponse<{ date: string; count: number }[]>(res);
}

export async function apiGetLoginHistoryDetails(): Promise<{ id: number; login_at: string }[]> {
    const res = await fetch(`${API_BASE}/auth/login-history-details`, { headers: authHeaders() });
    return handleResponse<{ id: number; login_at: string }[]>(res);
}

export function apiLogout() {
    removeToken();
    localStorage.removeItem('user');
    sessionStorage.removeItem('current_session_pass');
}

export async function apiDeleteAccount(): Promise<void> {
    const res = await fetch(`${API_BASE}/auth/profile`, {
        method: 'DELETE',
        headers: authHeaders(),
    });
    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to delete account');
    }
    apiLogout();
}

export async function apiChangePassword(currentPassword: string, newPassword: string): Promise<void> {
    const res = await fetch(`${API_BASE}/auth/password`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ currentPassword, newPassword }),
    });

    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to change password');
    }
}

// ── Dashboard API ─────────────────────────────────────────────────────────────
export async function apiGetLaunchedDashboards(): Promise<string[]> {
    const token = getToken();
    if (!token) return [];

    try {
        const res = await fetch(`${API_BASE}/dashboards`, { headers: authHeaders() });
        if (!res.ok) return [];
        const data = await res.json();
        return data.dashboards || [];
    } catch {
        return [];
    }
}

export async function apiLaunchDashboard(dashboardId: string, dashboardName?: string, dashboardUniquedId?: string): Promise<boolean> {
    const token = getToken();
    if (!token) return false;

    try {
        const res = await fetch(`${API_BASE}/dashboards/launch`, {
            method: 'POST',
            headers: authHeaders(),
            body: JSON.stringify({ dashboardId, dashboardName, dashboardUniquedId }),
        });
        return res.ok;
    } catch {
        return false;
    }
}

// ── Notifications API ─────────────────────────────────────────────────────────
export interface NotificationData {
    id: number;
    title: string;
    description: string;
    read: boolean;
    created_at: string;
}

export async function apiGetNotifications(): Promise<NotificationData[]> {
    const token = getToken();
    if (!token) return [];

    try {
        const res = await fetch(`${API_BASE}/notifications`, { headers: authHeaders() });
        if (!res.ok) return [];
        return await res.json();
    } catch {
        return [];
    }
}

export async function apiMarkNotificationRead(id: number): Promise<boolean> {
    const token = getToken();
    if (!token) return false;

    try {
        const res = await fetch(`${API_BASE}/notifications/${id}/read`, {
            method: 'PUT',
            headers: authHeaders(),
        });
        return res.ok;
    } catch {
        return false;
    }
}

export async function apiDeleteNotification(id: number): Promise<boolean> {
    const token = getToken();
    if (!token) return false;

    try {
        const res = await fetch(`${API_BASE}/notifications/${id}`, {
            method: 'DELETE',
            headers: authHeaders(),
        });
        return res.ok;
    } catch {
        return false;
    }
}

export async function apiMarkAllNotificationsRead(): Promise<boolean> {
    const token = getToken();
    if (!token) return false;

    try {
        const res = await fetch(`${API_BASE}/notifications/read-all`, {
            method: 'POST',
            headers: authHeaders(),
        });
        return res.ok;
    } catch {
        return false;
    }
}
