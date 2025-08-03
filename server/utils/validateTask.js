const validateTask = (data) => {
  const errors = {};

  if (!data.title || data.title.trim().length < 3) {
    errors.title = "Title is required (min 3 characters)";
  }

  if (data.description && data.description.trim().split(/\s+/).length > 200) {
    errors.description = "Description must be maximum 200 words.";
  }

  if (!data.dueDate) {
    errors.dueDate = "Due date is required";
  } else {
    const dueDate = new Date(data.dueDate);
    const now = new Date();
    if (dueDate < now) {
      errors.dueDate = "Due date must be in the future";
    }
  }

  if (!["Low", "Medium", "High"].includes(data.priority)) {
    errors.priority = "Priority must be Low, Medium, or High";
  }

  if (!["Pending", "Completed"].includes(data.status)) {
    errors.status = "Status must be Pending or Completed";
  }

  if (
    data.estimatedHours === undefined ||
    data.estimatedHours === "" ||
    isNaN(data.estimatedHours) ||
    Number(data.estimatedHours) <= 0
  ) {
    errors.estimatedHours = "Estimated hours must be a positive number";
  }

  if (data.externalUrl) {
    const urlPattern =
      /^(https?:\/\/)?([\w\-])+\.{1}[a-zA-Z]{2,}([\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.])*$/;
    if (!urlPattern.test(data.externalUrl)) {
      errors.externalUrl = "Invalid external URL";
    }
  }

  return errors;
};

module.exports = validateTask;
