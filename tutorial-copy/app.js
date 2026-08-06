import express from "express";
import cors from "cors";
import "./models/index.js";
import { loggers } from "./middlewares/loggers.js";
import studentRoutes from "./routes/studentRoutes.js";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";

const app=express();


// const PORT=3000;
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    methods: process.env.CORS_METHOD?.split(","),
  }),
);

app.use(loggers);
app.use(express.json());
app.get("/",(req,res)=>{
    res.send("api running");
});

app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);
// app.listen(PORT,()=>{
//     console.log(`server running on ${PORT}`);
// })

app.use(notFoundHandler);   // must come after all real routes
app.use(errorHandler);
export default app;