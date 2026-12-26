import pg from 'pg';

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
await client.query('ALTER TABLE bookings ADD COLUMN IF NOT EXISTS berth_code text');
await client.end();
