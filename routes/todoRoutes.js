const express = require("express");
const { 
	createTodo, 
	update, 
	getAllTodos, 
	getTodoById, 
	deleteTodo 
} = require("../controllers/todoController");
const router = express.Router();

router.get("/", getAllTodos);
router.get("/:id", getTodoById);
router.post("/create", createTodo);
router.put("/update/:id", update);
// router.delete("/delete/:id", deleteTodo); ???not working

module.exports = router;
