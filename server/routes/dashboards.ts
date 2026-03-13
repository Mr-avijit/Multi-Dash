import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import sql from '../db.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'resourcepen-fallback-secret';

// ── Middleware: extract user from token ───────────────────────────────────────
function getUserId(req: Request): number | null {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) return null;
        const decoded = jwt.verify(authHeader.slice(7), JWT_SECRET) as { id: number };
        return decoded.id;
    } catch {
        return null;
    }
}

// ── GET /api/dashboards — list user's launched dashboards ─────────────────────
router.get('/', async (req: Request, res: Response) => {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    try {
        const rows = await sql`
      SELECT dashboard_id, launched_at
      FROM user_dashboards
      WHERE user_id = ${userId}
      ORDER BY launched_at DESC
    `;
        return res.json({ dashboards: rows.map((r) => r.dashboard_id) });
    } catch (err) {
        console.error('Dashboards list error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

import { sendFirstLaunchEmail } from '../mail.js';

// ── POST /api/dashboards/launch — launch a dashboard ──────────────────────────
router.post('/launch', async (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });

    try {
        const decoded = jwt.verify(authHeader.slice(7), JWT_SECRET) as { id: number; email: string; name: string };
        const userId = decoded.id;
        const userEmail = decoded.email;
        const userName = decoded.name;

        const { dashboardId, dashboardName, dashboardUniquedId } = req.body;
        if (!dashboardId) return res.status(400).json({ error: 'dashboardId is required' });

        // Check if this is the user's FIRST EVER dashboard launch
        const existingCount = await sql`
            SELECT count(*) FROM user_dashboards WHERE user_id = ${userId}
        `;
        const isFirstLaunch = parseInt(existingCount[0].count) === 0;

        await sql`
            INSERT INTO user_dashboards (user_id, dashboard_id, dashboard_name, dashboard_uniqued_id)
            VALUES (${userId}, ${dashboardId}, ${dashboardName}, ${dashboardUniquedId})
            ON CONFLICT (user_id, dashboard_id) DO UPDATE 
            SET dashboard_name = EXCLUDED.dashboard_name, 
                dashboard_uniqued_id = EXCLUDED.dashboard_uniqued_id,
                launched_at = now()
        `;

        if (isFirstLaunch && userEmail) {
            // Trigger professional milestone email
            await sendFirstLaunchEmail(userEmail, userName || 'User', dashboardName || dashboardId);
        }

        return res.json({ success: true, isFirstLaunch });
    } catch (err) {
        console.error('Dashboard launch error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;
