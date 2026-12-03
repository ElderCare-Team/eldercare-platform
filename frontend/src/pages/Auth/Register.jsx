
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HeartHandshake,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck
} from 'lucide-react'

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'elderly'
  })

  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setMessage('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (form.password.length < 8) {
      setSuccess(false)
      setMessage('Password must contain at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setSuccess(false)
      setMessage('Passwords do not match.')
      return
    }

    // Temporary frontend validation.
    // Actual account creation will use the backend API.
    setSuccess(false)
    setMessage('Registration API is not connected yet. Backend integration is pending.')
  }

  return (
    <div className="flex min-h-screen bg-[#F5F3EE]">

      {/* Left Section */}
      <div className="hidden w-2/5 flex-col justify-between bg-[#171A1F] p-12 text-white lg:flex">

        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-[#087F8C] p-3">
            <HeartHandshake size={30} />
          </div>
          <span className="text-3xl font-bold">
            Elder<span className="text-[#087F8C]">Care</span>
          </span>
        </Link>

        <div>
          <p className="font-semibold uppercase tracking-widest text-[#087F8C]">
            Join ElderCare
          </p>

          <h1 className="mt-5 text-5xl font-bold leading-tight">
            Together, let's make
            <span className="text-[#087F8C]"> caring easier.</span>
          </h1>

          <p className="mt-6 leading-8 text-gray-400">
            Create your account and become part of a connected
            eldercare community built around trust, safety and compassion.
          </p>

          <div className="mt-10 space-y-4">
            <p className="flex items-center gap-3">
              <ShieldCheck className="text-[#087F8C]" />
              Trusted care management
            </p>
            <p className="flex items-center gap-3">
              <HeartHandshake className="text-[#087F8C]" />
              Personalized assistance
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 ElderCare. All rights reserved.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex w-full items-center justify-center px-5 py-12 lg:w-3/5">

        <div className="w-full max-w-xl">

          <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <HeartHandshake className="text-[#087F8C]" size={30} />
            <span className="text-2xl font-bold text-[#171A1F]">
              Elder<span className="text-[#087F8C]">Care</span>
            </span>
          </Link>

          <div className="mb-7">
            <h2 className="text-3xl font-bold text-[#171A1F]">
              Create Your Account
            </h2>
            <p className="mt-2 text-gray-500">
              Join ElderCare and get started today.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                Register As
              </label>

              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#087F8C]"
              >
                <option value="elderly">Elderly User</option>
                <option value="family">Family Member</option>
                <option value="caregiver">Caregiver</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                Full Name
              </label>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-4 outline-none focus:border-[#087F8C]"
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-3 outline-none focus:border-[#087F8C]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    required
                    autoComplete="tel"
                    className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-3 outline-none focus:border-[#087F8C]"
                  />
                </div>
              </div>

            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create a password (minimum 8 characters)"
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-12 outline-none focus:border-[#087F8C]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                Confirm Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-4 outline-none focus:border-[#087F8C]"
                />
              </div>
            </div>

            {/* Terms */}
            <p className="text-xs leading-5 text-gray-500">
              By creating an account, you agree to our Terms of Service
              and Privacy Policy.
            </p>

            {/* Message */}
            {message && (
              <p
                role="alert"
                className={`rounded-lg p-3 text-sm ${
                  success
                    ? 'bg-green-50 text-green-700'
                    : 'bg-red-50 text-red-600'
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087F8C] py-4 font-semibold text-white transition hover:bg-[#066b76]"
            >
              Create Account <ArrowRight size={19} />
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#087F8C] hover:underline">
              Sign In
            </Link>
          </p>

          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:text-[#087F8C]">
              ← Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Register
