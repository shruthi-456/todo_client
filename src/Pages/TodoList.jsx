import React, { useState, useEffect } from "react";
import "./css/Todo.css";

import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import CheckIcon from "@mui/icons-material/Check";
import axios from "axios";

const TodoList = () => {
  const [todo, setTodo] = useState("");
  const [status, setStatus] = useState(false);
  const [todoArray, setTodoArray] = useState([]);

  // 📌 Fetch all todos on first load
  useEffect(() => {
    getTodo();
  }, []);

  const postTodo = async () => {
    try {
      await axios.post("http://localhost:5000/api/todos", { todo });
      setTodo("");
      setStatus(true);

      getTodo(); // reload list

      // close alert after 3 sec
      setTimeout(() => setStatus(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  // ⭐ READ — Get Todos
  const getTodo = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/todos");
      setTodoArray(response.data);
    } catch (err) {
      console.error(err);
    }
  };


  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);
      getTodo(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="todoList">
      <Typography variant="h2" gutterBottom>
        Todo App
      </Typography>

      <Box sx={{ width: 500, maxWidth: "100%" }} className="box">
        <TextField
          fullWidth
          label="Enter Todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />

        <Stack direction="row" spacing={2} marginTop={2}>
          <Button variant="contained" className="but" onClick={postTodo}>
            Add Todo
          </Button>
        </Stack>
      </Box>

      {/* Success Alert */}
      {status && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            zIndex: "9999",
          }}
        >
          <Alert icon={<CheckIcon />} severity="success">
            Todo has been added successfully!
          </Alert>
        </div>
      )}

      
      <div style={{ marginTop: "30px" }}>
        <ul>
          {todoArray.map((res) => (
            <li key={res._id} className="todo-item">
              <h3>{res.todo}</h3>
              <Button
                variant="outlined"
                color="error"
                onClick={() => deleteTodo(res._id)}
                size="small"
                style={{ marginLeft: "20px" }}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;