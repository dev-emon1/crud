import { useState, useEffect } from "react";

const TaskForm = ({ onSubmit, initialData = {}, isEdit = false }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    estimatedHours: "",
    priority: "Low",
    status: "Pending",
    externalUrl: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setTask(initialData);
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!task.title || task.title.length < 3) {
      errs.title = "Title must be at least 3 characters.";
    }
    if (task.description && task.description.split(/\s+/).length > 200) {
      errs.description = "Description must be under 200 words.";
    }
    if (!task.dueDate || new Date(task.dueDate) < new Date()) {
      errs.dueDate = "Date must be in the future.";
    }
    if (!task.estimatedHours || task.estimatedHours <= 0) {
      errs.estimatedHours = "Hours must be a positive number.";
    }
    if (task.externalUrl && !/^https?:\/\//.test(task.externalUrl)) {
      errs.externalUrl = "URL must be valid.";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    onSubmit(task);
    setTask({
      title: "",
      description: "",
      dueDate: "",
      estimatedHours: "",
      priority: "Low",
      status: "Pending",
      externalUrl: "",
    });
  };

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow space-y-3"
    >
      <input
        className="input"
        name="title"
        placeholder="Title"
        value={task.title}
        onChange={handleChange}
      />
      {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

      <textarea
        className="input"
        name="description"
        placeholder="Description"
        value={task.description}
        onChange={handleChange}
      />
      {errors.description && (
        <p className="text-red-500 text-sm">{errors.description}</p>
      )}

      <input
        className="input"
        type="date"
        name="dueDate"
        value={task.dueDate}
        onChange={handleChange}
      />
      {errors.dueDate && (
        <p className="text-red-500 text-sm">{errors.dueDate}</p>
      )}

      <input
        className="input"
        type="number"
        name="estimatedHours"
        placeholder="Estimated Hours"
        value={task.estimatedHours}
        onChange={handleChange}
      />
      {errors.estimatedHours && (
        <p className="text-red-500 text-sm">{errors.estimatedHours}</p>
      )}

      <input
        className="input"
        name="externalUrl"
        placeholder="External URL"
        value={task.externalUrl}
        onChange={handleChange}
      />
      {errors.externalUrl && (
        <p className="text-red-500 text-sm">{errors.externalUrl}</p>
      )}

      <select
        className="input"
        name="priority"
        value={task.priority}
        onChange={handleChange}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select
        className="input"
        name="status"
        value={task.status}
        onChange={handleChange}
      >
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <button
        className="btn bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        type="submit"
      >
        {isEdit ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;
