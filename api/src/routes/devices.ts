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

export default router;
