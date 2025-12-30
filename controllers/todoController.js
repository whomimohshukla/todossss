// define your controllers here

const Todo = require("../models/Todo");

exports.createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    console.log(title);

    if (!title || !description) {
      return res.status(400).json({
        message: "please add title and description",
      });
    }
    console.log(title);

    // let create the entry in databse

    const data = await Todo.create({
      title,
      description,
    });

    // const data = Todo.Create({
    // 	title,
    // 	description,
    // });

    // const data=await Create

    res.status(200).json({
      message: "todo created succesfully",
      data,
    });
  } catch (error) {
    console.log("error", error.message);
    res.status(400).json({ message: "something went wrong" });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "title and description are required",
      });
    }

    const updatedData = await Todo.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );

    if (!updatedData) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json({
      message: "task updated successfully",
      data: updatedData,
    });
  } catch (error) {
    console.log("error", error.message);
    res.status(400).json({
      message: "something went wrong",
    });
  }
};

// Get all todos
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({});
    res.status(200).json({
      message: "todos retrieved successfully",
      data: todos,
    });
  } catch (error) {
    console.log("error", error.message);
    res.status(400).json({
      message: "something went wrong",
    });
  }
};

// Get todo by ID
exports.getTodoById = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json({
      message: "todo retrieved successfully",
      data: todo,
    });
  } catch (error) {
    console.log("error", error.message);
    res.status(400).json({
      message: "something went wrong",
    });
  }
};

// Delete todo
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json({
      message: "todo deleted successfully",
      data: deletedTodo,
    });
  } catch (error) {
    console.log("error", error.message);
    res.status(400).json({
      message: "something went wrong",
    });
  }
};
