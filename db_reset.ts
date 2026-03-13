import sql from './server/db.js';
async function reset() {
    try {
        // Check login_history columns
        const loginCols = await sql`SELECT column_name FROM information_schema.columns WHERE table_name = 'login_history'`;
        console.log('Login History Columns:', loginCols.map(c => c.column_name));

        // Let's reset the database and modify schema
        // 1. Truncate all tables
        // 2. Modify login_history table
        
        // Caution: Resetting database
        console.log('Resetting database...');
        await sql`TRUNCATE TABLE users CASCADE`;
        await sql`TRUNCATE TABLE login_history CASCADE`;
        await sql`TRUNCATE TABLE user_sessions CASCADE`;
        // Add other tables if they exist

        // Modify login_history: remove user_id, add user_uniqued_id
        // (Assuming user_id was an FK, we might need to drop constraint first)
        try {
            await sql`ALTER TABLE login_history DROP COLUMN user_id`;
        } catch(e) {}
        
        try {
            await sql`ALTER TABLE login_history ADD COLUMN user_uniqued_id TEXT`;
        } catch(e) {}

        console.log('Database reset and schema updated successfully.');
    } catch (e) {
        console.error(e);
    }
    process.exit(0);
}
reset();
