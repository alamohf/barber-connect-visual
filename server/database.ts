import 'dotenv/config';
import { Pool } from 'pg';

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const { rows } = await pool.query(
  'select * from buscar_barbearias_proximas($1, $2, $3)',
  [-5.1878, -37.3441, 5]
);
console.log(rows);