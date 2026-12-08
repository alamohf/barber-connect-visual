import 'dotenv/config';
import { Pool } from 'pg';

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});


const { rows } = await pool.query('select postgis_version() as v');
console.log(rows[0].v);