
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Phone,
  Mail,
  MapPin,
  HeartPulse,
  CalendarDays,
  ShieldCheck,
  Activity,
  Pencil,
} from "lucide-react";

const ElderlyDetails = () => {
  const navigate = useNavigate();

  // Sample elderly details for frontend demonstration
  const elderly = {
    name: "Ramesh Kumar",
    age: 72,
    gender: "Male",
    bloodGroup: "B+",
    phone: "+91 98765 43210",
    email: "ramesh@example.com",
    address: "Hyderabad, Telangana, India",
    emergencyContact: "Ananya Sharma",
    emergencyPhone: "+91 98765 12345",
    medicalConditions: ["Blood Pressure", "Diabetes"],
    allergies: ["Dust"],
    medications: ["BP Medicine", "Diabetes Medicine"],
    careNeeds: [
      "Daily health monitoring",
      "Medicine reminders",
      "Walking assistance",
      "Regular doctor visits",
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-4 md:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              onClick={() => navigate("/family/dashboard")}
              className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#087F8C]"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

            <h1 className="text-3xl font-bold text-[#171A1F]">
              Elderly Details
            </h1>
            <p className="mt-2 text-gray-500">
              View personal information and care requirements
            </p>
          </div>

          <button
            onClick={() => alert("Edit functionality will be connected later.")}
            className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-5 py-3 font-medium text-white hover:bg-[#066b75]"
          >
            <Pencil size={17} />
            Edit Details
          </button>
        </div>

        {/* Profile Card */}
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#087F8C]/10 text-[#087F8C]">
              <UserRound size={48} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#171A1F]">
                {elderly.name}
              </h2>
              <p className="mt-1 text-gray-500">
                {elderly.age} years old · {elderly.gender}
              </p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                <ShieldCheck size={15} />
                Profile Active
              </span>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mb-6 grid gap-6 md:grid-cols-2">

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-[#171A1F]">
              <UserRound className="text-[#087F8C]" />
              Personal Information
            </h3>

            <div className="space-y-5">
              <Info icon={<CalendarDays />} label="Age" value={`${elderly.age} years`} />
              <Info icon={<UserRound />} label="Gender" value={elderly.gender} />
              <Info icon={<HeartPulse />} label="Blood Group" value={elderly.bloodGroup} />
              <Info icon={<Phone />} label="Phone Number" value={elderly.phone} />
              <Info icon={<Mail />} label="Email Address" value={elderly.email} />
              <Info icon={<MapPin />} label="Address" value={elderly.address} />
            </div>
          </section>

          {/* Emergency Contact */}
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-[#171A1F]">
              <Phone className="text-[#087F8C]" />
              Emergency Contact
            </h3>

            <div className="rounded-xl bg-[#F5F3EE] p-5">
              <p className="text-sm text-gray-500">Contact Person</p>
              <h4 className="mt-1 text-lg font-bold text-[#171A1F]">
                {elderly.emergencyContact}
              </h4>

              <div className="mt-4 flex items-center gap-3 text-gray-600">
                <Phone size={18} className="text-[#087F8C]" />
                {elderly.emergencyPhone}
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              This contact person can be reached during emergencies.
            </p>
          </section>
        </div>

        {/* Health Information */}
        <section className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-[#171A1F]">
            <HeartPulse className="text-[#087F8C]" />
            Health Information
          </h3>

          <div className="grid gap-6 md:grid-cols-3">
            <HealthBox
              title="Medical Conditions"
              items={elderly.medicalConditions}
            />
            <HealthBox title="Allergies" items={elderly.allergies} />
            <HealthBox title="Current Medications" items={elderly.medications} />
          </div>
        </section>

        {/* Care Requirements */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-[#171A1F]">
            <Activity className="text-[#087F8C]" />
            Care Requirements
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            {elderly.careNeeds.map((need, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl bg-[#F5F3EE] p-4"
              >
                <ShieldCheck className="shrink-0 text-[#087F8C]" size={20} />
                <span className="text-sm font-medium text-gray-700">
                  {need}
                </span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

const Info = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <span className="mt-1 text-[#087F8C]">{icon}</span>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium text-[#171A1F]">{value}</p>
    </div>
  </div>
);

const HealthBox = ({ title, items }) => (
  <div className="rounded-xl bg-[#F5F3EE] p-4">
    <h4 className="mb-3 font-semibold text-[#171A1F]">{title}</h4>
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={index}
          className="rounded-full bg-white px-3 py-2 text-sm text-gray-700"
        >
          {item}
        </span>
      ))}
    </div>
  </div>
);

export default ElderlyDetails;
