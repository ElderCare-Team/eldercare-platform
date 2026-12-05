
import { useState } from "react";
import {
  Bell,
  CalendarCheck,
  Pill,
  CreditCard,
  CheckCheck,
  Trash2,
  Clock,
  Info,
} from "lucide-react";

function ElderlyNotifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Booking Confirmed",
      message: "Your caregiver booking with Ananya Sharma has been confirmed.",
      time: "10 minutes ago",
      type: "booking",
      read: false,
    },
    {
      id: 2,
      title: "Medication Reminder",
      message: "It's time to take your scheduled medication.",
      time: "1 hour ago",
      type: "medicine",
      read: false,
    },
    {
      id: 3,
      title: "Payment Successful",
      message: "Your payment of ₹1,500 has been recorded successfully.",
      time: "Yesterday",
      type: "payment",
      read: true,
    },
    {
      id: 4,
      title: "Upcoming Appointment",
      message: "Your care session is scheduled for tomorrow at 10:00 AM.",
      time: "Yesterday",
      type: "appointment",
      read: true,
    },
    {
      id: 5,
      title: "Welcome to ElderCare",
      message: "Thank you for choosing ElderCare for your support needs.",
      time: "2 days ago",
      type: "info",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((previous) =>
      previous.map((n) => ({ ...n, read: true }))
    );
  };

  const markRead = (id) => {
    setNotifications((previous) =>
      previous.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((n) => n.id !== id)
    );
  };

  const getIcon = (type) => {
    switch (type) {
      case "booking":
        return CalendarCheck;
      case "medicine":
        return Pill;
      case "payment":
        return CreditCard;
      case "appointment":
        return Clock;
      default:
        return Info;
    }
  };

  const getColor = (type) => {
    switch (type) {
      case "booking":
        return "bg-blue-50 text-blue-600";
      case "medicine":
        return "bg-orange-50 text-orange-600";
      case "payment":
        return "bg-green-50 text-green-600";
      case "appointment":
        return "bg-purple-50 text-purple-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-5 md:p-8">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-3 text-3xl font-bold text-[#171A1F]">
              <Bell className="text-[#087F8C]" size={30} />
              Notifications
            </h1>

            <p className="mt-2 text-gray-600">
              Stay updated about your care activities.
            </p>
          </div>

          <button
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-lg bg-[#087F8C] px-5 py-3 text-white hover:bg-[#066b76] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={18} />
            Mark All as Read
          </button>
        </div>

        <div className="mb-6 rounded-2xl bg-[#242A31] p-6 text-white">
          <p className="text-gray-300">Unread Notifications</p>

          <h2 className="mt-2 text-4xl font-bold">
            {unreadCount}
          </h2>

          <p className="mt-2 text-sm text-gray-300">
            You have {unreadCount} unread notification
            {unreadCount === 1 ? "" : "s"}.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#171A1F]">
              Recent Notifications
            </h2>

            <span className="text-sm text-gray-500">
              {notifications.length} total
            </span>
          </div>

          <div className="space-y-4">
            {notifications.map((notification) => {
              const Icon = getIcon(notification.type);

              return (
                <div
                  key={notification.id}
                  className={`flex flex-wrap items-start gap-4 rounded-xl border p-5 transition ${
                    notification.read
                      ? "border-gray-100 bg-white"
                      : "border-teal-100 bg-teal-50/40"
                  }`}
                >
                  <div className={`rounded-xl p-3 ${getColor(notification.type)}`}>
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-[#171A1F]">
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="rounded-full bg-[#087F8C] px-2 py-1 text-xs text-white">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {notification.message}
                    </p>

                    <p className="mt-3 flex items-center gap-1 text-xs text-gray-400">
                      <Clock size={13} />
                      {notification.time}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {!notification.read && (
                      <button
                        onClick={() => markRead(notification.id)}
                        title="Mark as read"
                        className="rounded-lg p-2 text-[#087F8C] hover:bg-teal-50"
                      >
                        <CheckCheck size={18} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(notification.id)}
                      title="Delete notification"
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}

            {notifications.length === 0 && (
              <div className="py-12 text-center">
                <Bell
                  size={42}
                  className="mx-auto mb-3 text-gray-300"
                />
                <h3 className="font-semibold text-[#171A1F]">
                  No Notifications
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  You're all caught up!
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default ElderlyNotifications;
