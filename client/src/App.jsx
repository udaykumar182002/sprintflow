import "./App.css"
import { useState, useEffect } from "react"
import axios from "axios"

function App() {

  const [tasks, setTasks] = useState([])

  const [newTask, setNewTask] = useState("")

  // Fetch Tasks
  useEffect(() => {

    axios
      .get("http://localhost:5000/tasks")

      .then(response => {
        setTasks(response.data)
      })

      .catch(error => {
        console.log(error)
      })

  }, [])

  // Add Task
  const addTask = async () => {

    if (newTask === "") return

    try {

      const response = await axios.post(
        "http://localhost:5000/tasks",
        {
          title: newTask
        }
      )

      setTasks([...tasks, response.data])

      setNewTask("")

    } catch (error) {
      console.log(error)
    }
  }

  // Delete Task
  const deleteTask = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/tasks/${id}`
      )

      const updatedTasks = tasks.filter(
        task => task._id !== id
      )

      setTasks(updatedTasks)

    } catch (error) {
      console.log(error)
    }
  }

  // Move Task
  const moveTask = async (id, newStatus) => {

    try {

      const task = tasks.find(
        task => task._id === id
      )

      const response = await axios.put(
        `http://localhost:5000/tasks/${id}`,
        {
          title: task.title,
          status: newStatus
        }
      )

      const updatedTasks = tasks.map(task => {

        if (task._id === id) {
          return response.data
        }

        return task
      })

      setTasks(updatedTasks)

    } catch (error) {
      console.log(error)
    }
  }

  // Edit Task
  const editTask = async (id) => {

    const updatedTitle =
      prompt("Enter new task title")

    if (!updatedTitle) return

    try {

      const task = tasks.find(
        task => task._id === id
      )

      const response = await axios.put(
        `http://localhost:5000/tasks/${id}`,
        {
          title: updatedTitle,
          status: task.status
        }
      )

      const updatedTasks = tasks.map(task => {

        if (task._id === id) {
          return response.data
        }

        return task
      })

      setTasks(updatedTasks)

    } catch (error) {
      console.log(error)
    }
  }

  // Task Counts
  const todoTasks = tasks.filter(
    task => task.status === "Todo"
  )

  const progressTasks = tasks.filter(
    task => task.status === "In Progress"
  )

  const doneTasks = tasks.filter(
    task => task.status === "Done"
  )

  return (
    <div className="app">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>TaskFlow</h2>

        <p>Dashboard</p>
        <p>Projects</p>
        <p>Tasks</p>
        <p>Settings</p>

      </div>

      {/* Main */}
      <div className="main">

        {/* Navbar */}
        <div className="navbar">
          <h2>Welcome Uday 👋</h2>
        </div>

        {/* Stats */}
        <div className="stats">

          <div className="card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="card">
            <h3>Todo</h3>
            <p>{todoTasks.length}</p>
          </div>

          <div className="card">
            <h3>In Progress</h3>
            <p>{progressTasks.length}</p>
          </div>

          <div className="card">
            <h3>Done</h3>
            <p>{doneTasks.length}</p>
          </div>

        </div>

        {/* Add Task */}
        <div className="add-task">

          <input
            type="text"
            placeholder="Enter task"
            value={newTask}
            onChange={(e) =>
              setNewTask(e.target.value)
            }
          />

          <button onClick={addTask}>
            Add Task
          </button>

        </div>

        {/* Board */}
        <div className="board">

          {/* Todo */}
          <div className="column">

            <h2>Todo</h2>

            {todoTasks.map(task => (

              <div
                className="task"
                key={task._id}
              >

                <p>{task.title}</p>

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>

                <button
                  onClick={() =>
                    editTask(task._id)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    moveTask(
                      task._id,
                      "In Progress"
                    )
                  }
                >
                  Move
                </button>

              </div>

            ))}

          </div>

          {/* In Progress */}
          <div className="column">

            <h2>In Progress</h2>

            {progressTasks.map(task => (

              <div
                className="task"
                key={task._id}
              >

                <p>{task.title}</p>

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>

                <button
                  onClick={() =>
                    editTask(task._id)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    moveTask(
                      task._id,
                      "Done"
                    )
                  }
                >
                  Move
                </button>

              </div>

            ))}

          </div>

          {/* Done */}
          <div className="column">

            <h2>Done</h2>

            {doneTasks.map(task => (

              <div
                className="task"
                key={task._id}
              >

                <p>{task.title}</p>

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>

                <button
                  onClick={() =>
                    editTask(task._id)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    moveTask(
                      task._id,
                      "Todo"
                    )
                  }
                >
                  Move
                </button>

              </div>

            ))}

          </div>

        </div>
      </div>
    </div>
  )
}

export default App