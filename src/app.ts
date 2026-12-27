import express from  "express";
import routerAuth from "./router/auth";
import cors from "cors";


const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://qubnix.com",
      "https://projectbkd.onrender.com",
      "https://www.qubnix.com",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.use(express.json())
app.use('/app',routerAuth)


export default app;


