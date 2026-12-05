
import { useState } from "react";
import { Bell, CheckCheck, Trash2, CalendarCheck, UserCheck, AlertCircle } from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "Booking Confirmed",
    message: "Your caregiver booking has been confirmed.",
    time: "10 minutes ago",
    type: "booking",
    read: false,
  },
  {
    id: 2,
    title: "Caregiver Assigned",
    message: "A caregiver has been assigned to your elderly family member.",
    time: "1 hour ago",
    type: "caregiver",
    read: false,
  },
  {
    id: 3,
    title: "Care Update",
    message: "Your elderly family member's care visit has been completed.",
    time: "Yesterday",
    type: "update",
    read: true,
  },
];

export default function FamilyNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true }))
    );
  };

  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const getIcon = (type) => {
    if (type === "booking") return <CalendarCheck size={20} />;
    if (type === "caregiver") return <UserCheck size={20} />;
    return <AlertCircle size={20} />;
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#171A1F]">
              Notifications
            </h1>
            <p className="mt-2 text-gray-600">
              Stay updated about your family member's care.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
            <Bell className="text-[#087F8C]" />
            <span className="font-semibold text-[#171A1F]">
              {unreadCount} Unread
            </span>
          </div>
        </div>

        <div className="mb-5 flex justify-end">
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 rounded-lg bg-[#087F8C] px-4 py-2 text-sm font-medium text-white hover:bg-[#066873]"
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>
        </div>

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <Bell size={40} className="mx-auto mb-3 text-gray-400" />
              <h2 className="text-lg font-semibold text-[#171A1F]">
                No notifications
              </h2>
              <p className="mt-2 text-gray-500">
                You're all caught up!
              </p>
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col gap-4 rounded-2xl border p-5 shadow-sm sm:flex-row sm:items-center ${
                  item.read
                    ? "border-gray-100 bg-white"
                    : "border-teal-100 bg-teal-50"
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#087F8C]">
                  {getIcon(item.type)}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-[#171A1F]">
                      {item.title}
                    </h3>
                    {!item.read && (
                      <span className="rounded-full bg-[#087F8C] px-2 py-1 text-xs text-white">
                        New
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-gray-600">
                    {item.message}
                  </p>
                  <p className="mt-2 text-xs text-gray-400">
                    {item.time}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {!item.read && (
                    <button
                      onClick={() => markRead(item.id)}
                      className="text-sm font-medium text-[#087F8C] hover:underline"
                    >
                      Mark read
                    </button>
                  )}

                  <button
                    onClick={() => deleteNotification(item.id)}
                    aria-label="Delete notification"
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
