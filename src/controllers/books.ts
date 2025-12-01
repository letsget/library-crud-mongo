import { NextFunction, Request, Response } from "express";
import { Book } from "../models/book";

export const addBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const book = req.body;
  try {
    const newBook = await Book.create(book);
    res.status(201).send(newBook);
  } catch (error) {
    next();
  }
};

export const getAllBooks = async (req: Request, res: Response) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    console.error("Ошибка при получении книг:", error);
    res.status(500).json({
      error: "Произошла ошибка при получении книг",
    });
  }
};

export const getBookById = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const book = await Book.findById(id).orFail();
    res.send(book);
  } catch (error) {
    console.error("Ошибка при получении книг:", error);
    res.status(404).json({
      error: "Произошла ошибка при получении книг",
    });
  }
};

export const deleteBookById = async (req: Request, res: Response) => {
  const id = req.params.id;
  console.log("delete book by id called");
  try {
    const book = await Book.findByIdAndDelete(id).orFail();
    res.send(book);
  } catch (error) {
    res.status(404).json({
      error: `Не удается получить книгу по id ${id}`,
    });
  }
};

export const updateBookById = async (req: Request, res: Response) => {
  const id = req.params.id;
  const book = req.body;
  try {
    const updatedBook = await Book.findByIdAndUpdate(id, book, {
      new: true,
    });
    res.status(200).send(updatedBook);
  } catch (error) {
    console.log("error", error);
    res.status(404).json({ message: "Не удается обновить книгу по id" });
  }
};
