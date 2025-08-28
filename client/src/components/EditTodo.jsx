import React, { Fragment, useState } from "react";

export default function EditTodo ({todo}) {
  const [task, setTask] = useState(todo.task);

  //Function to Handle Todos Edit
  const onUpdateTodo = async (e) => {
    e.preventDefault();
    try {
      const body = { task }
      const response = await fetch(`http://localhost:5001/todos/${todo.todo_id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
      });
      window.location = "/";
      
    } catch(err) {console.error(err.message)}
  }
  

  return(
    <Fragment>
      <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target={`#myModal${todo.todo_id}`}>
        Edit
      </button>

      <div 
        class="modal fade" 
        id={`myModal${todo.todo_id}`} 
        data-bs-backdrop="false"
        data-bs-keyboard="false"
      >
        <div class="modal-dialog">
          <div class="modal-content">

            <div class="modal-header bg-primary">
              <h4 class="modal-title text-white">Edit Todo</h4>
              <button 
                type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"
                onClick={() => setTask(todo.task)}
              ></button>
            </div>

            <div class="modal-body">
              <input 
                type="text" 
                className="form-control"
                onChange={(e) => setTask(e.target.value)}
                value={task}
              />
            </div>

            <div class="modal-footer">
              <button 
                type="button" class="btn btn-primary" data-bs-dismiss="modal"
                onClick={(e) => onUpdateTodo(e)}
              >
                Save
              </button>
            </div>

          </div>
        </div>
      </div>
    </Fragment>
  );
}