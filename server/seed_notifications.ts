import sql from './db.js';

async function seedNotifications() {
    try {
        console.log('🌱 Seeding demo notifications...');
        
        // Get the first user to seed notifications for
        const users = await sql`SELECT id FROM users LIMIT 1`;
        if (users.length === 0) {
            console.log('❌ No users found to seed notifications for.');
            return;
        }
        
        const userId = users[0].id;
        
        const demoNotifications = [
            {
                user_id: userId,
                title: 'Welcome to ResourcePen 🎉',
                description: 'We\'re thrilled to have you here! Explore your new dashboard and start managing your resources smarter than ever before.',
                read: false
            },
            {
                user_id: userId,
                title: 'System Security Alert',
                description: 'Your account was accessed from a new device in London, UK. If this was you, you can safely ignore this message.',
                read: true
            },
            {
                user_id: userId,
                title: 'New Feature: Glassmorphism UI',
                description: 'We\'ve just rolled out a major design update! Your dashboard now features a sleek, premium glassmorphism aesthetic.',
                read: false
            },
            {
                user_id: userId,
                title: 'Subscription Confirmed',
                description: 'Your Premium plan is now active. You have unlimited access to all advanced analytics and custom dashboard widgets.',
                read: false
            },
            {
                user_id: userId,
                title: 'Resource Limit Reached',
                description: 'You have used 80% of your current storage quota. Consider upgrading your plan to avoid any service interruption.',
                read: true
            }
        ];

        for (const n of demoNotifications) {
            await sql`
                INSERT INTO notifications (user_id, title, description, read)
                VALUES (${n.user_id}, ${n.title}, ${n.description}, ${n.read})
            `;
        }

        console.log('✅ Demo notifications seeded successfully!');
    } catch (err) {
        console.error('❌ Seeding failed:', err);
    } finally {
        process.exit();
    }
}

seedNotifications();
