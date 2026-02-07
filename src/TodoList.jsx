import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList(){
    const [todos, setTodos] = useState([
        {task: "sample-task", id: uuidv4(), completed: false},
    ]);

    const [newTodo, setNewTodo] = useState("");

    const updateTodoValue = (event) =>{
        setNewTodo(event.target.value);
    };

    const addNewTask = () => {
        setTodos((prevTodos) => [
            ...prevTodos,
            {task: newTodo, id: uuidv4(), completed: false},
        ]);
        setNewTodo("");
    };

    const deleteTodo = (id) => {
        setTodos((prevTodos) =>
            prevTodos.filter((todo) => todo.id !== id)
        );
    };

    const upperCaseAll = () => {
        setTodos((prevTodos) => 
            prevTodos.map((todo) => ({
                ...todo,
                task: todo.task.toUpperCase(),
            }))
        );
    };

    const upperCaseOne = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => {
            if (todo.id === id) {
                return {
                ...todo,
                task: todo.task.toUpperCase(),
                };
            }
            return todo;
            })
        );
    };

    const toggleComplete = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => {
            if (todo.id === id) {
                return {
                ...todo,
                completed: !todo.completed,
                };
            }
            return todo;
            })
        );
    };


    return (
        <div>
            <input
                placeholder="add a task"
                value={newTodo}
                onChange={updateTodoValue}    
            />

            <br></br>

            <button onClick={addNewTask}>Add Task</button>

            <hr/>

            <h4>Tasks Todo</h4>
       <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
              }}
            >
              {todo.task}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>
              delete
            </button>

            <button onClick={() => upperCaseOne(todo.id)}>
              uppercase
            </button>

            <button onClick={() => toggleComplete(todo.id)}>
              {todo.completed ? "Undo" : "Done"}
            </button>
          </li>
        ))}
      </ul>

            <button onClick={upperCaseAll}>Uppercase All</button>
        </div>
    )
}
