import sql from './server/db.js';

async function checkLoginHistory() {
    try {
        const users = await sql`SELECT id, email FROM users`;
        console.log('Users:', users);
        
        const history = await sql`SELECT * FROM login_history LIMIT 10`;
        console.log('Login History (first 10):', history);
        
        const counts = await sql`SELECT user_id, count(*) FROM login_history GROUP BY user_id`;
        console.log('Login Counts by User:', counts);
    } catch (err) {
        console.error('Error checking login history:', err);
    } finally {
        process.exit();
    }
}

checkLoginHistory();
