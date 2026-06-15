import express from "express";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "fs";
import { parse } from "yaml";
import deviceRoutes from "./src/routes/devices.js";

const app = express();
const port = process.env.PORT || 4000;

const swaggerDoc = parse(readFileSync("./src/swagger/swagger.yaml", "utf8"));

app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));
app.use("/api/devices", deviceRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  console.log(`Swagger docs at http://localhost:${port}/api-docs`);
});
