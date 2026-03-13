import postgres from 'postgres';
import dotenv from 'dotenv';

dotenv.config();

const sql = postgres({
    host: process.env.DB_HOST || 'db.lzrleychyxakkfewsdjn.supabase.co',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'postgres',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    ssl: { rejectUnauthorized: false },
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
});

export default sql;
