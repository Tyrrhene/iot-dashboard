import * as deviceRepository from "../repositories/deviceRepositories.js";
import type { Device } from "../types/device.js";

export const getAllDevices = async (): Promise<Device[]> => {
  return deviceRepository.findAll();
};
