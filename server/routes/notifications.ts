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

// ── Demo Data Seeker ──────────────────────────────────────────────────────────
async function seedDemoNotifications(userId: number) {
    const demoData = [
        { title: "Welcome 🎉", description: "Thanks for checking out the smart dashboard!" },
        { title: "System Update", description: "We've rolled out a new feature for you." },
        { title: "New Mail", description: "You have a new message from Sarah." },
        { title: "Reminder", description: "Don't forget to finish your profile setup." }
    ];

    for (const item of demoData) {
        await sql`
            INSERT INTO notifications (user_id, title, description)
            VALUES (${userId}, ${item.title}, ${item.description})
        `;
    }
}

// ── GET /api/notifications ───────────────────────────────────────────────────
router.get('/', async (req: Request, res: Response) => {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    try {
        // Check if user has notifications
        let rows = await sql`
            SELECT id, title, description, read, created_at
            FROM notifications
            WHERE user_id = ${userId}
            ORDER BY created_at DESC
        `;

        // If no notifications exist, seed demo data and fetch again
        if (rows.length === 0) {
            await seedDemoNotifications(userId);
            rows = await sql`
                SELECT id, title, description, read, created_at
                FROM notifications
                WHERE user_id = ${userId}
                ORDER BY created_at DESC
            `;
        }

        return res.json(rows);
    } catch (err) {
        console.error('Notifications fetch error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── PUT /api/notifications/:id/read ──────────────────────────────────────────
router.put('/:id/read', async (req: Request, res: Response) => {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });
    const notificationId = req.params.id;

    try {
        await sql`
            UPDATE notifications
            SET read = true
            WHERE id = ${notificationId} AND user_id = ${userId}
        `;
        return res.json({ success: true });
    } catch (err) {
        console.error('Notification mark read error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── POST /api/notifications/read-all ─────────────────────────────────────────
router.post('/read-all', async (req: Request, res: Response) => {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    try {
        await sql`
            UPDATE notifications
            SET read = true
            WHERE user_id = ${userId}
        `;
        return res.json({ success: true });
    } catch (err) {
        console.error('Notification read all error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

// ── DELETE /api/notifications/:id ────────────────────────────────────────────
router.delete('/:id', async (req: Request, res: Response) => {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });
    const notificationId = req.params.id;

    try {
        await sql`
            DELETE FROM notifications
            WHERE id = ${notificationId} AND user_id = ${userId}
        `;
        return res.json({ success: true });
    } catch (err) {
        console.error('Notification delete error:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;
