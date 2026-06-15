import request from "supertest";
import express from "express";
import router from "../routes/devices";
import * as deviceService from "../services/deviceService.js";
import type { Device } from "../types/device.js";

const app = express();
app.use(express.json());
app.use("/devices", router);

const mockDevice: Device = {
  id: 1,
  mac_address: "AA:BB:CC:DD:EE:01",
  name: "Front Door Camera",
  type: "security_camera",
  ip_address: "192.168.1.50",
  location: "entrance",
  status: "active",
  created_at: new Date(),
  updated_at: new Date(),
};

const mockDevices: Device[] = [
  mockDevice,
  {
    id: 2,
    mac_address: "AA:BB:CC:DD:EE:02",
    name: "Back Garden Camera",
    type: "security_camera",
    ip_address: "192.168.1.51",
    location: "garden",
    status: "active",
    created_at: new Date(),
    updated_at: new Date(),
  },
];

const spyOn = <T extends object, K extends keyof T>(
  obj: T,
  method: K,
): jest.SpyInstance =>
  jest.spyOn(obj, method as jest.FunctionPropertyNames<Required<T>>);

beforeEach(() => {
  jest.restoreAllMocks();
});

describe("GET /devices", () => {
  it("returns 200 with all devices", async () => {
    spyOn(deviceService, "getAllDevices").mockResolvedValue(mockDevices);
    const res = await request(app).get("/devices");
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(2);
    expect(res.body.data).toHaveLength(2);
  });

  it("returns 200 with empty list when no devices exist", async () => {
    spyOn(deviceService, "getAllDevices").mockResolvedValue([]);
    const res = await request(app).get("/devices");
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(0);
    expect(res.body.data).toEqual([]);
  });

  it("returns 500 when service throws", async () => {
    spyOn(deviceService, "getAllDevices").mockRejectedValue(
      new Error("DB error"),
    );
    const res = await request(app).get("/devices");
    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Failed to retrieve devices");
  });
});

describe("GET /devices/:id", () => {
  it("returns 200 with the device", async () => {
    spyOn(deviceService, "getDevice").mockResolvedValue(mockDevice);
    const res = await request(app).get("/devices/1");
    expect(res.status).toBe(200);
    expect(res.body.data.mac_address).toBe("AA:BB:CC:DD:EE:01");
  });

  it("returns 404 when device does not exist", async () => {
    spyOn(deviceService, "getDevice").mockResolvedValue(null);
    const res = await request(app).get("/devices/999");
    expect(res.status).toBe(404);
    expect(res.body.message).toBe("Device 999 not found");
  });

  it("returns 400 for a non-numeric id", async () => {
    const res = await request(app).get("/devices/abc");
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid device ID");
  });

  it("returns 400 for id of zero", async () => {
    const res = await request(app).get("/devices/0");
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid device ID");
  });

  it("returns 400 for a negative id", async () => {
    const res = await request(app).get("/devices/-1");
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid device ID");
  });

  it("returns 500 when service throws", async () => {
    spyOn(deviceService, "getDevice").mockRejectedValue(new Error("DB error"));
    const res = await request(app).get("/devices/1");
    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Failed to retrieve device");
  });
});

describe("POST /devices", () => {
  const validPayload = {
    mac_address: "AA:BB:CC:DD:EE:01",
    name: "Front Door Camera",
    type: "security_camera",
    location: "entrance",
  };

  it("returns 201 with created device", async () => {
    spyOn(deviceService, "createDevice").mockResolvedValue(mockDevice);
    const res = await request(app).post("/devices").send(validPayload);
    expect(res.status).toBe(201);
    expect(res.body.data.id).toBe(1);
  });

  it("returns 400 when required fields are missing", async () => {
    const res = await request(app).post("/devices").send({ name: "Camera" });
    expect(res.status).toBe(400);
    expect(res.body.message).toContain("mac_address");
  });

  it("returns 400 for an invalid MAC address", async () => {
    const res = await request(app)
      .post("/devices")
      .send({ ...validPayload, mac_address: "not-a-mac" });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid MAC address format");
  });

  it("returns 400 for an invalid device type", async () => {
    const res = await request(app)
      .post("/devices")
      .send({ ...validPayload, type: "toaster" });
    expect(res.status).toBe(400);
    expect(res.body.message).toContain("Type must be one of");
  });

  it("returns 409 on duplicate MAC address", async () => {
    const duplicateError = Object.assign(new Error("duplicate"), {
      code: "23505",
    });
    spyOn(deviceService, "createDevice").mockRejectedValue(duplicateError);
    const res = await request(app).post("/devices").send(validPayload);
    expect(res.status).toBe(409);
    expect(res.body.message).toContain("MAC address already exists");
  });

  it("returns 500 when service throws a generic error", async () => {
    spyOn(deviceService, "createDevice").mockRejectedValue(
      new Error("DB error"),
    );
    const res = await request(app).post("/devices").send(validPayload);
    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Failed to create device");
  });
});

describe("PUT /devices/:id", () => {
  it("returns 200 with the updated device", async () => {
    const updated = { ...mockDevice, status: "inactive" };
    spyOn(deviceService, "updateDevice").mockResolvedValue(updated);
    const res = await request(app)
      .put("/devices/1")
      .send({ status: "inactive" });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("inactive");
  });

  it("returns 404 when device does not exist", async () => {
    spyOn(deviceService, "updateDevice").mockResolvedValue(null);
    const res = await request(app)
      .put("/devices/999")
      .send({ status: "inactive" });
    expect(res.status).toBe(404);
    expect(res.body.message).toBe("Device 999 not found");
  });

  it("returns 400 for an invalid id", async () => {
    const res = await request(app)
      .put("/devices/abc")
      .send({ status: "inactive" });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid device ID");
  });

  it("returns 400 when body is empty", async () => {
    const res = await request(app).put("/devices/1").send({});
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("No fields provided to update");
  });

  it("returns 400 for an invalid status value", async () => {
    const res = await request(app).put("/devices/1").send({ status: "broken" });
    expect(res.status).toBe(400);
    expect(res.body.message).toContain("Status must be one of");
  });

  it("returns 500 when service throws", async () => {
    spyOn(deviceService, "updateDevice").mockRejectedValue(
      new Error("DB error"),
    );
    const res = await request(app)
      .put("/devices/1")
      .send({ status: "inactive" });
    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Failed to update device");
  });
});

describe("DELETE /devices/:id", () => {
  it("returns 200 on successful delete", async () => {
    spyOn(deviceService, "getDevice").mockResolvedValue(mockDevice);
    spyOn(deviceService, "deleteDevice").mockResolvedValue(undefined);
    const res = await request(app).delete("/devices/1");
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Device 1 deleted successfully");
  });

  it("returns 404 when device does not exist", async () => {
    spyOn(deviceService, "getDevice").mockResolvedValue(null);
    const res = await request(app).delete("/devices/999");
    expect(res.status).toBe(404);
    expect(res.body.message).toBe("Device 999 not found");
  });

  it("returns 400 for an invalid id", async () => {
    const res = await request(app).delete("/devices/abc");
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid device ID");
  });

  it("returns 500 when delete service throws", async () => {
    spyOn(deviceService, "getDevice").mockResolvedValue(mockDevice);
    spyOn(deviceService, "deleteDevice").mockRejectedValue(
      new Error("DB error"),
    );
    const res = await request(app).delete("/devices/1");
    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Failed to delete device");
  });
});
