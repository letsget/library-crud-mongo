import express from "express";
import mongoose from "mongoose";
import booksRouter from "./routes/books";

const app = express();
app.use(express.json());
app.use("/api", booksRouter);

const run = async () => {
  try {
    await mongoose.connect(
      "mongodb://root:example@localhost:27017/library?authSource=admin",
    );
    app.listen(3050, () => {
      console.log("Started on", 3050);
    });
    console.log("MongoDB подключена успешно");
  } catch (error) {
    console.error("Ошибка подключения к MongoDB:", error);
    process.exit(1);
  }
};

run();
