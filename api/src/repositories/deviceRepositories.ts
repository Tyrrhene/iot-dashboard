import pool from "../db/client.js";
import type { Device } from "../types/device.js";

export const findAll = async (): Promise<Device[]> => {
  const result = await pool.query(
    "SELECT * FROM devices ORDER BY created_at DESC",
  );
  return result.rows;
};

export const findOne = async (id: number): Promise<Device[]> => {
  const result = await pool.query("SELECT * FROM devices WHERE id = $1", [id]);
  return result.rows[0] ?? null;
};
