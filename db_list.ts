import sql from './server/db.js';
async function list() {
    try {
        const tables = await sql`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`;
        console.log('Tables:', tables.map(t => t.table_name));
    } catch (e) {
        console.error(e);
    }
    process.exit(0);
}
list();
