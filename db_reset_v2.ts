import sql from './server/db.js';
async function reset() {
    try {
        console.log('Resetting database data...');
        // Truncate existing tables
        await sql`TRUNCATE TABLE users CASCADE`;
        await sql`TRUNCATE TABLE login_history CASCADE`;
        await sql`TRUNCATE TABLE notifications CASCADE`;
        await sql`TRUNCATE TABLE user_dashboards CASCADE`;

        console.log('Tables truncated.');

        // Update login_history schema
        console.log('Updating login_history schema...');
        
        // Remove existing column if exists
        try {
            await sql`ALTER TABLE login_history DROP COLUMN user_id`;
        } catch(e) {
            console.log('user_id column already gone or error dropping it');
        }

        // Add user_uniqued_id if not exists
        try {
            const check = await sql`SELECT column_name FROM information_schema.columns WHERE table_name = 'login_history' AND column_name = 'user_uniqued_id'`;
            if (check.length === 0) {
                await sql`ALTER TABLE login_history ADD COLUMN user_uniqued_id TEXT`;
                console.log('Added user_uniqued_id column.');
            } else {
                console.log('user_uniqued_id already exists.');
            }
        } catch(e) {
            console.error('Error adding user_uniqued_id:', e);
        }

        console.log('Database reset and schema updated successfully.');
    } catch (e) {
        console.error('Reset failed:', e);
    }
    process.exit(0);
}
reset();
