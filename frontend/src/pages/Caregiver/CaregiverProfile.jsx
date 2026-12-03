
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  GraduationCap,
  Clock,
  Star,
  ShieldCheck,
  CalendarDays,
  Pencil,
} from "lucide-react";

const CaregiverProfile = () => {
  const navigate = useNavigate();

  const caregiver = {
    name: "Priya Sharma",
    role: "Professional Caregiver",
    email: "priya@example.com",
    phone: "+91 98765 43210",
    location: "Hyderabad, Telangana",
    experience: "4 Years",
    qualification: "Diploma in Nursing",
    rating: "4.8 / 5",
    completedBookings: 45,
    availability: "Available",
    languages: ["English", "Hindi", "Telugu"],
    specializations: [
      "Elderly Care",
      "Personal Care",
      "Medication Assistance",
      "Mobility Support",
    ],
    workingHours: "9:00 AM - 6:00 PM",
    about:
      "Experienced caregiver dedicated to providing compassionate and reliable care for elderly individuals. Skilled in daily assistance, medication reminders, and health monitoring.",
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-4 md:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <button
          onClick={() => navigate("/caregiver/dashboard")}
          className="mb-5 flex items-center gap-2 text-sm text-gray-600 hover:text-[#087F8C]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#171A1F]">
              My Profile
            </h1>
            <p className="mt-2 text-gray-500">
              View your professional information and care experience.
            </p>
          </div>

          <button
            onClick={() => alert("Profile editing will be connected later.")}
            className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-5 py-3 font-medium text-white hover:bg-[#066b75]"
          >
            <Pencil size={17} />
            Edit Profile
          </button>
        </div>

        {/* Profile Header Card */}
        <section className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#087F8C]/10 text-[#087F8C]">
              <UserRound size={48} />
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-[#171A1F]">
                {caregiver.name}
              </h2>
              <p className="mt-1 text-gray-500">{caregiver.role}</p>

              <div className="mt-3 flex flex-wrap justify-center gap-3 sm:justify-start">
                <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                  <ShieldCheck size={15} />
                  {caregiver.availability}
                </span>

                <span className="flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
                  <Star size={15} />
                  {caregiver.rating}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            icon={<Briefcase />}
            label="Experience"
            value={caregiver.experience}
          />
          <Stat
            icon={<Star />}
            label="Rating"
            value={caregiver.rating}
          />
          <Stat
            icon={<CalendarDays />}
            label="Completed Bookings"
            value={caregiver.completedBookings}
          />
        </div>

        {/* Main Information */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Contact Information */}
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-5 text-lg font-bold text-[#171A1F]">
              Contact Information
            </h3>

            <div className="space-y-5">
              <Info icon={<Mail />} label="Email" value={caregiver.email} />
              <Info icon={<Phone />} label="Phone" value={caregiver.phone} />
              <Info icon={<MapPin />} label="Location" value={caregiver.location} />
            </div>
          </section>

          {/* Professional Information */}
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-5 text-lg font-bold text-[#171A1F]">
              Professional Information
            </h3>

            <div className="space-y-5">
              <Info
                icon={<GraduationCap />}
                label="Qualification"
                value={caregiver.qualification}
              />
              <Info
                icon={<Briefcase />}
                label="Experience"
                value={caregiver.experience}
              />
              <Info
                icon={<Clock />}
                label="Working Hours"
                value={caregiver.workingHours}
              />
            </div>
          </section>
        </div>

        {/* About */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-3 text-lg font-bold text-[#171A1F]">
            About Me
          </h3>
          <p className="leading-7 text-gray-600">{caregiver.about}</p>
        </section>

        {/* Specializations */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-[#171A1F]">
            Specializations
          </h3>

          <div className="flex flex-wrap gap-3">
            {caregiver.specializations.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#087F8C]/10 px-4 py-2 text-sm font-medium text-[#087F8C]"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-[#171A1F]">
            Languages Known
          </h3>

          <div className="flex flex-wrap gap-3">
            {caregiver.languages.map((language) => (
              <span
                key={language}
                className="rounded-lg bg-[#F5F3EE] px-4 py-2 text-sm text-gray-700"
              >
                {language}
              </span>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

const Stat = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
    <div className="rounded-xl bg-[#087F8C]/10 p-3 text-[#087F8C]">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <h3 className="mt-1 text-xl font-bold text-[#171A1F]">{value}</h3>
    </div>
  </div>
);

const Info = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <span className="mt-1 text-[#087F8C]">{icon}</span>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium text-[#171A1F]">{value}</p>
    </div>
  </div>
);

export default CaregiverProfile;
