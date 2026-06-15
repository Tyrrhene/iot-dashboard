import pool from "../db/client.js";
import type { Device } from "../types/device.js";

export const findAll = async (): Promise<Device[]> => {
  const result = await pool.query(
    "SELECT * FROM devices ORDER BY created_at DESC",
  );
  return result.rows;
};
