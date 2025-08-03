const TaskCard = ({ task, onDelete, onEdit }) => {
  return (
    <div className="bg-white shadow p-4 rounded space-y-2">
      <h2 className="text-xl font-bold">{task.title}</h2>
      <p>{task.description}</p>
      <p className="text-sm text-gray-600">
        📅 Due: {new Date(task.dueDate).toLocaleDateString()}
      </p>
      <p className="text-sm">⏱ {task.estimatedHours} hours</p>
      <p className="text-sm text-blue-600">Priority: {task.priority}</p>
      <p className="text-sm">Status: {task.status}</p>
      {task.externalUrl && (
        <a
          href={task.externalUrl}
          target="_blank"
          className="text-blue-500 underline text-sm"
        >
          Visit Link
        </a>
      )}
      <div className="flex gap-2">
        <button
          className="btn bg-yellow-500 text-white px-3 py-1 rounded"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button
          className="btn bg-red-600 text-white px-3 py-1 rounded"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
