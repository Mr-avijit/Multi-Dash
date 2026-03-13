import sql from './server/db.js';

async function check() {
  try {
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `;
    console.log('Tables:', tables.map(t => t.table_name));
    
    if (tables.some(t => t.table_name === 'login_history')) {
        const count = await sql`SELECT count(*) FROM login_history`;
        console.log('Login History Count:', count[0].count);
    } else {
        console.log('login_history table MISSING');
    }
  } catch (err) {
    console.error('DB Error:', err);
  } finally {
    await sql.end();
  }
}

check();
