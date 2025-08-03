import { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask, updateTask } from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editTask, setEditTask] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      alert("Error fetching tasks");
    }
    setLoading(false);
  };

  const handleCreate = async (taskData) => {
    try {
      await createTask(taskData);
      loadTasks();
    } catch (err) {
      alert("Error creating task");
    }
  };

  const handleUpdate = async (taskData) => {
    try {
      await updateTask(editTask._id, taskData);
      setEditTask(null);
      loadTasks();
    } catch (err) {
      alert("Error updating task");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;
    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      alert("Error deleting task");
    }
  };

  const handleEdit = (task) => {
    setEditTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">📋 Simple TODO App</h1>

      <TaskForm
        onSubmit={editTask ? handleUpdate : handleCreate}
        initialData={editTask}
        isEdit={!!editTask}
      />

      {editTask && (
        <div className="text-center">
          <button
            className="text-sm text-blue-600"
            onClick={() => setEditTask(null)}
          >
            Cancel Edit
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-center">Loading tasks...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
