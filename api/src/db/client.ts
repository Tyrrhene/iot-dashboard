import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  host: process.env.POSTGRES_HOST || "localhost",
  port: Number(process.env.POSTGRES_PORT) || 5432,
  user: process.env.POSTGRES_USER || "iot_user",
  password: process.env.POSTGRES_PASSWORD || "iot_pass",
  database: process.env.POSTGRES_DB || "iot_db",
});

export default pool;
