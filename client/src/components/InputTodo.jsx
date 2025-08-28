import React, {useState, Fragment} from "react";

export default function InputTodo() {
  const [task, setTask] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = { task };
      const response = await fetch("http://localhost:5001/todos", { 
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
       });
       window.location = "/";
    } catch (err) {console.error(err.message)}
  }

  return (
    <Fragment>
      <h1 className="text-center mt-4 fw-bold">TODO APP</h1>
      <form className="d-flex mt-4 justify-content-center" onSubmit={handleFormSubmit}>
        <input 
          type="text"
          className="form-control w-75"
          value={task}
          onChange={e => setTask(e.target.value)}
        />
        <button className="btn btn-primary">Add</button>
      </form>
    </Fragment>
  );
}