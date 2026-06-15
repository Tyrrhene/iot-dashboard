import * as deviceRepository from "../repositories/deviceRepositories.js";
import type { Device } from "../types/device.js";

export const getAllDevices = async (): Promise<Device[]> => {
  return deviceRepository.findAll();
};

export const getDevice = async (id: number): Promise<Device[]> => {
  return deviceRepository.findOne(id);
};
