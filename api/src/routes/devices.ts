import { Router, Request, Response } from "express";
import * as deviceService from "../services/deviceService.js";

const router = Router();

const isValidId = (id: number) => !isNaN(id) && id > 0;

router.get("/", async (req: Request, res: Response) => {
  try {
    const devices = await deviceService.getAllDevices();
    res.status(200).json({
      count: devices.length,
      data: devices,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve devices",
    });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!isValidId(id)) {
      res.status(400).json({ message: "Invalid device ID" });
      return;
    }

    const device = await deviceService.getDevice(id);

    if (!device) {
      res.status(404).json({ message: `Device ${id} not found` });
      return;
    }

    res.status(200).json({ data: device });
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve device" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const { mac_address, name, type, ip_address, location, status } = req.body;

    if (!mac_address || !name || !type || !location) {
      res
        .status(400)
        .json({ message: "mac_address, name, type and location are required" });
      return;
    }

    const macRegex = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/;
    if (!macRegex.test(mac_address)) {
      res.status(400).json({ message: "Invalid MAC address format" });
      return;
    }

    const validTypes = [
      "security_camera",
      "sensor",
      "pir_detector",
      "security_light",
    ];
    if (!validTypes.includes(type)) {
      res
        .status(400)
        .json({ message: `Type must be one of: ${validTypes.join(", ")}` });
      return;
    }

    const device = await deviceService.createDevice({
      mac_address,
      name,
      type,
      ip_address,
      location,
      status,
    });
    res.status(201).json({ data: device });
  } catch (error: any) {
    if (error.code === "23505") {
      res
        .status(409)
        .json({ message: "A device with this MAC address already exists" });
      return;
    }
    console.log(error);
    res.status(500).json({ message: "Failed to create device" });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!isValidId(id)) {
      res.status(400).json({ message: "Invalid device ID" });
      return;
    }

    if (Object.keys(req.body).length === 0) {
      res.status(400).json({ message: "No fields provided to update" });
      return;
    }

    const validStatuses = ["active", "inactive", "on", "off"];
    if (req.body.status && !validStatuses.includes(req.body.status)) {
      res.status(400).json({
        message: `Status must be one of: ${validStatuses.join(", ")}`,
      });
      return;
    }

    const device = await deviceService.updateDevice(id, req.body);

    if (!device) {
      res.status(404).json({ message: `Device ${id} not found` });
      return;
    }

    res.status(200).json({ data: device });
  } catch (error) {
    res.status(500).json({ message: "Failed to update device" });
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!isValidId(id)) {
      res.status(400).json({ message: "Invalid device ID" });
      return;
    }

    const device = await deviceService.getDevice(id);
    if (!device) {
      res.status(404).json({ message: `Device ${id} not found` });
      return;
    }

    await deviceService.deleteDevice(id);
    res.status(200).json({ message: `Device ${id} deleted successfully` });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete device" });
  }
});

export default router;
