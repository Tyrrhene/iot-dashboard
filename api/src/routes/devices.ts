import { Router, Request, Response } from "express";
import * as deviceService from "../services/deviceService.js";

const router = Router();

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

export default router;
