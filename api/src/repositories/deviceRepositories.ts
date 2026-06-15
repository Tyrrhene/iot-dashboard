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

export const create = async (
  device: Omit<Device, "id" | "created_at" | "updated_at">,
): Promise<Device> => {
  const { mac_address, name, type, ip_address, location, status } = device;

  const query = `
    INSERT INTO devices (mac_address, name, type, ip_address, location, status)
    VALUES (\$1, \$2, \$3, \$4, \$5, \$6)
    RETURNING *
  `;

  const values = [
    mac_address,
    name,
    type,
    ip_address,
    location,
    status || "active",
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};
