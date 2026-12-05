
import { useState } from "react";
import {
  User, Mail, Phone, MapPin, Calendar,
  Heart, Edit, Save, ShieldCheck
} from "lucide-react";

function ElderlyProfile() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Ramesh Kumar",
    email: "ramesh@gmail.com",
    phone: "9876543210",
    age: "68",
    address: "Hyderabad, Telangana",
    emergencyName: "Ananya Sharma",
    emergencyPhone: "9876501234",
    medicalConditions: "Blood pressure",
    careNeeds: "Daily assistance and medication reminders",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setEditing(false);
    alert("Profile updated successfully!");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none focus:border-teal-600";

  const fields = [
    { label: "Full Name", name: "name", icon: User },
    { label: "Email Address", name: "email", icon: Mail },
    { label: "Phone Number", name: "phone", icon: Phone },
    { label: "Age", name: "age", icon: Calendar },
    { label: "Address", name: "address", icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-5 md:p-8">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#171A1F]">
              My Profile
            </h1>
            <p className="mt-2 text-gray-600">
              Manage your personal information and care details.
            </p>
          </div>

          <button
            onClick={() =>
              editing ? handleSave() : setEditing(true)
            }
            className="flex items-center gap-2 rounded-lg bg-[#087F8C] px-5 py-3 font-medium text-white hover:bg-[#066b76]"
          >
            {editing ? <Save size={18} /> : <Edit size={18} />}
            {editing ? "Save Changes" : "Edit Profile"}
          </button>
        </div>

        <div className="mb-6 rounded-2xl bg-[#242A31] p-6 text-white">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#087F8C]">
              <User size={38} />
            </div>

            <div>
              <h2 className="text-2xl font-semibold">
                {profile.name}
              </h2>
              <p className="mt-1 text-gray-300">
                Elderly Member · EC1024
              </p>
              <p className="mt-2 text-sm text-teal-300">
                <ShieldCheck className="mr-1 inline" size={16} />
                Registered Member
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-[#171A1F]">
              <User className="text-[#087F8C]" />
              Personal Information
            </h3>

            <div className="space-y-5">
              {fields.map((field) => {
                const Icon = field.icon;

                return (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-medium text-gray-600">
                      {field.label}
                    </label>

                    <div className="relative">
                      <Icon
                        size={18}
                        className="absolute left-3 top-3.5 text-gray-400"
                      />

                      <input
                        name={field.name}
                        value={profile[field.name]}
                        onChange={handleChange}
                        disabled={!editing}
                        className={`${inputClass} pl-10 disabled:bg-gray-50 disabled:text-gray-600`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="space-y-6">

            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-[#171A1F]">
                <Heart className="text-red-500" />
                Health Information
              </h3>

              <label className="mb-2 block text-sm font-medium text-gray-600">
                Medical Conditions
              </label>
              <textarea
                name="medicalConditions"
                value={profile.medicalConditions}
                onChange={handleChange}
                disabled={!editing}
                className={`${inputClass} mb-5 min-h-24 disabled:bg-gray-50`}
              />

              <label className="mb-2 block text-sm font-medium text-gray-600">
                Care Requirements
              </label>
              <textarea
                name="careNeeds"
                value={profile.careNeeds}
                onChange={handleChange}
                disabled={!editing}
                className={`${inputClass} min-h-24 disabled:bg-gray-50`}
              />
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-[#171A1F]">
                <ShieldCheck className="text-[#087F8C]" />
                Emergency Contact
              </h3>

              <label className="mb-2 block text-sm font-medium text-gray-600">
                Contact Name
              </label>
              <input
                name="emergencyName"
                value={profile.emergencyName}
                onChange={handleChange}
                disabled={!editing}
                className={`${inputClass} mb-5 disabled:bg-gray-50`}
              />

              <label className="mb-2 block text-sm font-medium text-gray-600">
                Contact Phone
              </label>
              <input
                name="emergencyPhone"
                value={profile.emergencyPhone}
                onChange={handleChange}
                disabled={!editing}
                className={`${inputClass} disabled:bg-gray-50`}
              />
            </section>
          </div>
        </div>

        {editing && (
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setEditing(false)}
              className="rounded-lg border border-gray-300 px-5 py-3 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="rounded-lg bg-[#087F8C] px-5 py-3 text-white hover:bg-[#066b76]"
            >
              Save Profile
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default ElderlyProfile;
