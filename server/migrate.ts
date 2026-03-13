import sql from './db.js';

async function migrate() {
  console.log('🔄 Running database migrations...\n');

  // ── Users table ─────────────────────────────────────────────────────────
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id            SERIAL PRIMARY KEY,
      name          TEXT NOT NULL,
      email         TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role          TEXT NOT NULL DEFAULT 'user',
      avatar        TEXT,
      bio           TEXT DEFAULT '',
      company       TEXT DEFAULT '',
      location      TEXT DEFAULT '',
      created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;

  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS gender TEXT DEFAULT 'other'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS skills TEXT DEFAULT ''`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS website TEXT DEFAULT ''`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS github_url TEXT DEFAULT ''`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS dribbble_url TEXT DEFAULT ''`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS linkedin_url TEXT DEFAULT ''`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS cover_photo TEXT DEFAULT ''`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS banner_theme TEXT DEFAULT 'default'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS dark_mode BOOLEAN DEFAULT false`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS accent_color TEXT DEFAULT 'indigo'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS border_radius TEXT DEFAULT 'xl'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS animation_mode TEXT DEFAULT 'smooth'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS toast_position TEXT DEFAULT 'bottom-center'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS toast_style TEXT DEFAULT 'pill'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS uniqued_id TEXT UNIQUE`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS encrypted_password TEXT`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active'`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS failed_attempts INTEGER DEFAULT 0`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS locked_until TIMESTAMPTZ`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS otp_code TEXT`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS otp_expiry TIMESTAMPTZ`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS auth_method TEXT DEFAULT 'email'`;
  await sql`UPDATE users SET uniqued_id = upper(substr(md5(random()::text), 1, 8)) WHERE uniqued_id IS NULL`;
  await sql`ALTER TABLE users ALTER COLUMN uniqued_id SET NOT NULL`;

  console.log('  ✅ users table ready');

  // ── User dashboards (which dashboards a user has "launched") ─────────
  await sql`
    CREATE TABLE IF NOT EXISTS user_dashboards (
      id            SERIAL PRIMARY KEY,
      user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      dashboard_id  TEXT NOT NULL,
      dashboard_name TEXT,
      dashboard_uniqued_id TEXT,
      launched_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
      UNIQUE(user_id, dashboard_id)
    )
  `;
  await sql`ALTER TABLE user_dashboards ADD COLUMN IF NOT EXISTS dashboard_name TEXT`;
  await sql`ALTER TABLE user_dashboards ADD COLUMN IF NOT EXISTS dashboard_uniqued_id TEXT`;
  console.log('  ✅ user_dashboards table ready');

  // ── Notifications ───────────────────────────────────────────────────────
  await sql`
    CREATE TABLE IF NOT EXISTS notifications (
      id          SERIAL PRIMARY KEY,
      user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
      title       TEXT NOT NULL,
      description TEXT NOT NULL,
      read        BOOLEAN NOT NULL DEFAULT false,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  // ── Login history (for contribution chart) ───────────────────────────
  await sql`
    CREATE TABLE IF NOT EXISTS login_history (
      id            SERIAL PRIMARY KEY,
      user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      login_at      TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  console.log('  ✅ login_history table ready');

  console.log('\n🎉 All migrations completed successfully!');
  await sql.end();
  process.exit(0);
}

migrate().catch((err) => {
  console.error('❌ Migration failed:', err);
  process.exit(1);
});
