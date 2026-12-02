
function FilterBar({ filters, setFilters }) {
  function handleChange(e) {
    const { name, value } = e.target;

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="status-filter">Status</label>
        <select
          id="status-filter"
          name="status"
          value={filters.status}
          onChange={handleChange}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority-filter">Priority</label>
        <select
          id="priority-filter"
          name="priority"
          value={filters.priority}
          onChange={handleChange}
        >
          <option value="All">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          name="category"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="All">All</option>
          <option value="Personal">Personal</option>
          <option value="Office">Office</option>
          <option value="Learning">Learning</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="dueDate-filter">Due Date</label>
        <select
          id="dueDate-filter"
          name="dueDate"
          value={filters.dueDate}
          onChange={handleChange}
        >
          <option value="All">All</option>
          <option value="Today">Today</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
