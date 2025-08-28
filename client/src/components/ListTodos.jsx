import React, { useState, useEffect, Fragment } from "react";
import EditTodo from "./EditTodo";

export default function ListTodos() {
  const [allTodos, setAllTodos] = useState([]);

  //Delete todos function
  const deleteTodo = async (id) => {
    try {
      const todoToDelete = await fetch(`http://localhost:5001/todos/${id}`, {
        method: "DELETE"
      });
      
      setAllTodos(allTodos.filter((todo) => todo.todo_id !== id));
    } catch(err) {console.error(err.message)}
  }

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const todos = await fetch("http://localhost:5001/todos");
        const data = await todos.json();
        setAllTodos(data);
      } catch (err) {
        console.error(err.message);
      }
    }
    fetchTodos();
  }, []);

  return(
  <Fragment>
    <div className="container mt-4">
      <h2 className="fs-3 fw-bold opacity-75">TODO LIST</h2>        
      <table className="table table-dark table-striped">
        <thead>
          <tr>
            <th className="fs-4">Task</th>
            <th className="fs-4">Edit</th>
            <th className="fs-4">Delete</th>
          </tr>
        </thead>
          <tbody>
            {allTodos.map((todo) => (
            <tr key={todo.todo_id}>
              <td>{todo.task}</td>
              <td><EditTodo todo={todo}/></td>
              <td><button className="btn btn-primary" onClick={() => deleteTodo(todo.todo_id)}>Delete</button></td>
            </tr>
            ))}
          </tbody>
      </table>
    </div> 
  </Fragment>
  );
}