const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5001;
const pool = require("./db_connect"); // Enables us to run queires with postgres using pool.query()

//middleware
app.use(cors());
app.use(express.json()); //to access req.body

//ROUTES

//Create a todo
app.post("/todos", async (req, res) => {
  try{
    const { task } = req.body;
    const new_task = await pool.query(
      "INSERT INTO todo (task) VALUES($1) RETURNING *", [task]
    );
    res.json(new_task.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});
//Get all todos
app.get("/todos", async (req, res) => {
  try{
    const all_todos = await pool.query(
      "SELECT todo_id, task FROM todo"
    );
    res.json(all_todos.rows);
  } catch (err) {
    console.error(err.message);
  }
});
//Get a todo
app.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await pool.query(
      "SELECT todo_id, task FROM todo WHERE todo_id = $1", [id]
    );
    res.json(todo.rows[0]);
  } catch (err) {console.error(err.message)}
});
//update a todo
app.put("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { task } = req.body;
    const update_todo = await pool.query(
      "UPDATE todo SET task = $1 WHERE todo_id = $2", [task, id]
    );
    res.json("Todo was updated successfully!!!");
  } catch (err) {console.error(err.message)} 
});
//Delete a todo
app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const delete_todo = await pool.query(
      "DELETE FROM todo WHERE todo_id = $1", [id]
    );
    res.json("Todo was Deleted Successfully!!!");
  } catch (err) {console.error(err.message)}
});

app.listen(PORT, () => {
  console.info("Server is running on port " + PORT + "!!!");
});