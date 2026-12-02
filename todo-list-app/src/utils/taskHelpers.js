
export function filterTasks(tasks = [], search = "", filters = {}) {
  if (!Array.isArray(tasks)) return [];

  const searchText = search.trim().toLowerCase();

  return tasks.filter((task) => {
    const title = String(task.title || "");
    const description = String(task.description || "");

    const matchesSearch =
      title.toLowerCase().includes(searchText) ||
      description.toLowerCase().includes(searchText);

    const matchesStatus =
      !filters.status ||
      filters.status === "All" ||
      task.status === filters.status;

    const matchesPriority =
      !filters.priority ||
      filters.priority === "All" ||
      task.priority === filters.priority;

    const matchesCategory =
      !filters.category ||
      filters.category === "All" ||
      task.category === filters.category;

    const today = new Date().toLocaleDateString("en-CA");

    let matchesDueDate = true;

    if (filters.dueDate === "Today") {
      matchesDueDate = task.dueDate === today;
    } else if (filters.dueDate === "Upcoming") {
      matchesDueDate = task.dueDate > today;
    } else if (filters.dueDate === "Overdue") {
      matchesDueDate =
        task.dueDate < today &&
        task.status !== "Completed";
    }

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesCategory &&
      matchesDueDate
    );
  });
}


export function sortTasks(tasks = [], sortBy = "latest") {
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const priorityOrder = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  return [...safeTasks].sort((a, b) => {
    switch (sortBy) {
      case "latest":
        return new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0);

      case "oldest":
        return new Date(a.createdAt || 0) -
          new Date(b.createdAt || 0);

      case "dueDate":
        return (a.dueDate || "").localeCompare(b.dueDate || "");

      case "priority":
        return (
          (priorityOrder[b.priority] || 0) -
          (priorityOrder[a.priority] || 0)
        );

      case "alphabetical":
        return (a.title || "").localeCompare(b.title || "");

      default:
        return 0;
    }
  });
}
