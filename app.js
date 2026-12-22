import express from "express";
import path from "path";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";
import cors from "cors";
import http from "http"


import connectDB from "./src/config/db.js";


import userRoutes from "./src/routes/userRoutes.js";
import bikeRoutes from "./src/routes/bikeRoutes.js"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()

app.use(express.json())
app.use(cors())
app.use(fileUpload({}))
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")))

connectDB();

app.use("/api/auth", userRoutes);
app.use("/api/bikes", bikeRoutes);


const PORT = 6000;

app.listen(PORT, () => {
  console.log("Сервер успешно запущен на порту: " + PORT);
});