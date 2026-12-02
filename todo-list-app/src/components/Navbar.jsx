
import { useState } from "react";

import {
  FiBell,
  FiUser,
  FiPlusCircle,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

function Navbar({ notifications = [] }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  function getNotificationIcon(type) {
    switch (type) {
      case "created":
        return <FiPlusCircle />;
      case "updated":
        return <FiEdit2 />;
      case "deleted":
        return <FiTrash2 />;
      default:
        return <FiBell />;
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-actions">
        <div
          className="notification-wrapper"
          onMouseEnter={() => setShowNotifications(true)}
          onMouseLeave={() => setShowNotifications(false)}
        >
          <button
            className="notification-btn"
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <FiBell />

            {unreadCount > 0 && (
              <span className="notification-count">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <div className="notification-header">
                <h3>Notifications</h3>
              </div>

              <div className="notification-list">
                {notifications.length === 0 ? (
                  <p className="empty-notifications">
                    No notifications yet.
                  </p>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`notification-item ${
                        notification.read ? "" : "unread"
                      }`}
                    >
                      <div className="notification-icon">
                        {getNotificationIcon(notification.type)}
                      </div>

                      <div className="notification-content">
                        <p>{notification.message}</p>

                        <span>
                          {new Date(
                            notification.createdAt
                          ).toLocaleString()}
                        </span>
                      </div>

                      {!notification.read && (
                        <span className="unread-dot"></span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="user-profile">
          <div className="user-avatar">
            <FiUser />
          </div>

          <div className="user-info">
            <strong>My Workspace</strong>
            <span>Personal Account</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
