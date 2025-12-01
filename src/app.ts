import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import booksRouter from "./routes/books";

const app = express();
app.use(express.json());
app.use("/api", booksRouter);

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL as string);
    app.listen(3050, () => {
      console.log("Started on", process.env.PORT);
    });
    console.log("MongoDB подключена успешно");
  } catch (error) {
    console.error("Ошибка подключения к MongoDB:", error);
    process.exit(1);
  }
};

run();
