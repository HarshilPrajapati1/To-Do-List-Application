
import { NavLink } from "react-router-dom";

import {
  FiGrid,
  FiList,
  FiPlusCircle,
  FiCheckSquare,
  FiCalendar,
} from "react-icons/fi";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <FiCheckSquare />
        </div>
        <h2>Todo List App</h2>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MENU</p>

        <nav>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FiGrid />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FiList />
            <span>All Tasks</span>
          </NavLink>

          <NavLink
            to="/add-task"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FiPlusCircle />
            <span>Add Task</span>
          </NavLink>
        </nav>


      </div>

      <div className="sidebar-footer">
        <p>Stay focused.</p>
        <span>One task at a time.</span>
      </div>
    </aside>
  );
}

export default Sidebar;
