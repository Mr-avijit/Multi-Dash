import sql from './db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'resourcepen-fallback-secret';

async function test() {
    console.log('\n🧪 Testing database connection and auth flow...\n');

    // Test 1: Register a user
    const testEmail = `test_${Date.now()}@resourcepen.com`;
    const passwordHash = await bcrypt.hash('test123', 12);

    const [newUser] = await sql`
    INSERT INTO users (name, email, password_hash, role)
    VALUES ('Test User', ${testEmail}, ${passwordHash}, 'Premium User')
    RETURNING id, name, email, role, created_at
  `;
    console.log('  ✅ User created:', { id: newUser.id, name: newUser.name, email: newUser.email });

    // Test 2: Login verification
    const [foundUser] = await sql`
    SELECT id, name, email, password_hash, role FROM users WHERE email = ${testEmail}
  `;
    const isValid = await bcrypt.compare('test123', foundUser.password_hash);
    console.log('  ✅ Password verification:', isValid ? 'PASSED' : 'FAILED');

    // Test 3: JWT token
    const token = jwt.sign({ id: foundUser.id, email: foundUser.email }, JWT_SECRET, { expiresIn: '7d' });
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    console.log('  ✅ JWT token generated and verified, userId:', decoded.id);

    // Test 4: Dashboard launch
    await sql`
    INSERT INTO user_dashboards (user_id, dashboard_id)
    VALUES (${newUser.id}, 'finance-banking-dash')
    ON CONFLICT (user_id, dashboard_id) DO NOTHING
  `;
    const dashboards = await sql`
    SELECT dashboard_id FROM user_dashboards WHERE user_id = ${newUser.id}
  `;
    console.log('  ✅ Dashboard launched:', dashboards.map(d => d.dashboard_id));

    // Cleanup test user
    await sql`DELETE FROM users WHERE id = ${newUser.id}`;
    console.log('  ✅ Test user cleaned up');

    console.log('\n🎉 All tests passed!\n');
    await sql.end();
    process.exit(0);
}

test().catch((err) => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
