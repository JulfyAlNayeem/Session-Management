import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectionDB } from "./db/index.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

(async () => {
  const PORT = process.env.PORT || 8000;
  const DATABASE_URL = process.env.DATABASE_URL;
  await connectionDB(DATABASE_URL);

  app.get("/", (req, res) => {
    res.json({
      success: true,
      message: "Backend running successfully",
    });
  });
})();

export { app };
