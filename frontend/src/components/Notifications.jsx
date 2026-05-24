import { useEffect, useState } from "react";

export default function Notifications() {

  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {

    const fetchNotifications = async () => {

      const res = await fetch(
        "https://your-backend.com/api/notification/list",
        {
          headers: {
            Authorization:
              `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      const data = await res.json();

      setNotifications(data);
    };

    fetchNotifications();

  }, []);

  return (
    <div>

      <h2>🔔 Notifications</h2>

      {notifications.length === 0 && (
        <p>No notifications yet</p>
      )}

      {notifications.map((n) => (
        <div key={n._id}>

          <h4>{n.title}</h4>
          <p>{n.message}</p>

        </div>
      ))}

    </div>
  );
}