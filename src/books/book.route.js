const express = require("express");
const router = express.Router();
const Book = require("./book.model");
const {
  postABook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteABook,
} = require("./book.controller");
const verifyAdminToken = require("../middleware/verifyAdminToken");

// CODE FLOW
// frontend -> backend-server -> controller -> book-schema -> db -> response data to server -> back to frontend

// post -> when submitting something from frontend to db
// get -> when we want to get something from db
// put -> when we want to edit/update something
// delete -> when we want to delete something

// post a book
router.post("/create-book", verifyAdminToken, postABook);

// get all books
router.get("/", getAllBooks);

// get a book
router.get("/:id", getSingleBook);

// update a book
router.put("/edit/:id", verifyAdminToken, updateBook);

// delete a book
router.delete("/:id", verifyAdminToken, deleteABook);

module.exports = router;
