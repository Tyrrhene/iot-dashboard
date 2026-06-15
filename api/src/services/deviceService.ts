import * as deviceRepository from "../repositories/deviceRepositories.js";
import type { Device } from "../types/device.js";

export const getAllDevices = async (): Promise<Device[]> => {
  return deviceRepository.findAll();
};

export const getDevice = async (id: number): Promise<Device[]> => {
  return deviceRepository.findOne(id);
};

export const createDevice = async (
  device: Omit<Device, "id" | "created_at" | "updated_at">,
): Promise<Device> => {
  return await deviceRepository.create(device);
};
