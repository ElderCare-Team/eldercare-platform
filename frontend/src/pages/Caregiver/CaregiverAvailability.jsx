
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  CheckCircle,
  Save,
  Sun,
  Moon,
} from "lucide-react";

const initialDays = [
  { day: "Monday", available: true, start: "09:00", end: "18:00" },
  { day: "Tuesday", available: true, start: "09:00", end: "18:00" },
  { day: "Wednesday", available: true, start: "09:00", end: "18:00" },
  { day: "Thursday", available: true, start: "09:00", end: "18:00" },
  { day: "Friday", available: true, start: "09:00", end: "18:00" },
  { day: "Saturday", available: false, start: "09:00", end: "13:00" },
  { day: "Sunday", available: false, start: "09:00", end: "13:00" },
];

const CaregiverAvailability = () => {
  const navigate = useNavigate();

  const [days, setDays] = useState(initialDays);
  const [availableNow, setAvailableNow] = useState(true);
  const [saved, setSaved] = useState(false);

  const updateDay = (index, field, value) => {
    setDays((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
    setSaved(false);
  };

  const saveSchedule = () => {
    localStorage.setItem("caregiverAvailability", JSON.stringify({
      availableNow,
      days,
    }));
    setSaved(true);
  };

  const availableCount = days.filter((day) => day.available).length;

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-4 md:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <button
          onClick={() => navigate("/caregiver/dashboard")}
          className="mb-5 flex items-center gap-2 text-sm text-gray-600 hover:text-[#087F8C]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#171A1F]">
            My Availability
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your working days and preferred hours.
          </p>
        </div>

        {/* Availability Status */}
        <section className="mb-6 flex flex-col justify-between gap-5 rounded-2xl bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-[#087F8C]/10 p-3 text-[#087F8C]">
              <CheckCircle size={28} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#171A1F]">
                Current Availability Status
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {availableNow
                  ? "You are currently available for bookings."
                  : "You are currently unavailable for new bookings."}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setAvailableNow(!availableNow);
              setSaved(false);
            }}
            className={`rounded-xl px-5 py-3 font-semibold text-white ${
              availableNow
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-500 hover:bg-gray-600"
            }`}
          >
            {availableNow ? "Available" : "Unavailable"}
          </button>
        </section>

        {/* Summary Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <CalendarDays className="text-[#087F8C]" size={24} />
              <p className="text-sm text-gray-500">Available Days</p>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#171A1F]">
              {availableCount} / 7
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Clock className="text-[#087F8C]" size={24} />
              <p className="text-sm text-gray-500">Unavailable Days</p>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#171A1F]">
              {7 - availableCount}
            </h2>
          </div>
        </div>

        {/* Weekly Schedule */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#171A1F]">
              Weekly Schedule
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Choose the days and hours you can provide care.
            </p>
          </div>

          <div className="space-y-4">
            {days.map((item, index) => (
              <div
                key={item.day}
                className="flex flex-col gap-4 rounded-xl border border-gray-100 p-4 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex items-center justify-between gap-3 lg:w-44">
                  <span className="font-semibold text-[#171A1F]">
                    {item.day}
                  </span>

                  <button
                    onClick={() =>
                      updateDay(index, "available", !item.available)
                    }
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.available
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.available ? "Available" : "Unavailable"}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div>
                    <label className="mb-1 block text-xs text-gray-500">
                      Start Time
                    </label>
                    <input
                      type="time"
                      value={item.start}
                      disabled={!item.available}
                      onChange={(e) =>
                        updateDay(index, "start", e.target.value)
                      }
                      className="rounded-lg border border-gray-200 p-2 text-sm disabled:bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-gray-500">
                      End Time
                    </label>
                    <input
                      type="time"
                      value={item.end}
                      disabled={!item.available}
                      onChange={(e) =>
                        updateDay(index, "end", e.target.value)
                      }
                      className="rounded-lg border border-gray-200 p-2 text-sm disabled:bg-gray-100"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Save Button */}
          <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-gray-500">
              Save your schedule to keep your availability preferences.
            </p>

            <button
              onClick={saveSchedule}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087F8C] px-6 py-3 font-semibold text-white hover:bg-[#066b75] sm:w-auto"
            >
              <Save size={18} />
              Save Schedule
            </button>
          </div>

          {saved && (
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-green-600">
              <CheckCircle size={18} />
              Your availability schedule has been saved successfully!
            </p>
          )}
        </section>

        {/* Information */}
        <div className="mt-6 rounded-xl border border-[#087F8C]/20 bg-[#087F8C]/5 p-5">
          <div className="flex items-start gap-3">
            <Sun className="mt-1 text-[#087F8C]" size={22} />
            <div>
              <h3 className="font-semibold text-[#171A1F]">
                Availability Reminder
              </h3>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Keep your schedule updated so families can find suitable
                caregivers. Your saved preferences are currently stored
                locally in your browser for demonstration.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CaregiverAvailability;
