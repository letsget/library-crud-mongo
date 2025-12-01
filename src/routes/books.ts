import Router from "express";
import {
  getAllBooks,
  getBookById,
  deleteBookById,
  addBook,
  updateBookById,
} from "../controllers/books";

const router = Router();

router.post("/books", addBook);
router.get("/books", getAllBooks);
router.get("/books/:id", getBookById);
router.delete("/books/:id", deleteBookById);
router.put("/books/:id", updateBookById);

export default router;
