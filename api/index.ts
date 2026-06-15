import deviceRoutes from "./src/routes/devices.js";

const express = require("express");
const app = express();
const port = 4000;
app.use(express.json());

app.get("/", (req: any, res: { send: (arg0: string) => void }) => {
  res.send("Hello World!");
});

app.use("/api/devices", deviceRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
