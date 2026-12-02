
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  HeartHandshake,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck
} from 'lucide-react'

function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'family'
  })

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.email || !form.password || !form.role) {
      setError('Please fill in all fields.')
      return
    }

    const dashboardRoutes = {
      elderly: '/elderly/dashboard',
      family: '/family/dashboard',
      caregiver: '/caregiver/dashboard',
      admin: '/admin/dashboard'
    }

    navigate(dashboardRoutes[form.role])
  }

  return (
    <div className="flex min-h-screen bg-[#F5F3EE]">

      {/* Left Side */}
      <div className="hidden w-1/2 flex-col justify-between bg-[#171A1F] p-12 text-white lg:flex">

        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-[#087F8C] p-3">
            <HeartHandshake size={30} />
          </div>
          <span className="text-3xl font-bold">
            Elder<span className="text-[#087F8C]">Care</span>
          </span>
        </Link>

        <div>
          <p className="mb-5 font-semibold uppercase tracking-widest text-[#087F8C]">
            Welcome Back
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            Care that connects.
            <span className="text-[#087F8C]">
              {' '}Love that protects.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-gray-400">
            Stay connected with your loved ones and access
            trusted eldercare services whenever you need them.
          </p>

          <div className="mt-10 flex items-center gap-3 text-gray-300">
            <ShieldCheck className="text-[#087F8C]" />
            Secure and intelligent care management
          </div>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 ElderCare. All rights reserved.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">

        <div className="w-full max-w-md">

          <Link to="/" className="mb-10 flex items-center gap-2 lg:hidden">
            <HeartHandshake className="text-[#087F8C]" size={30} />
            <span className="text-2xl font-bold text-[#171A1F]">
              Elder<span className="text-[#087F8C]">Care</span>
            </span>
          </Link>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#171A1F]">
              Welcome Back!
            </h2>
            <p className="mt-3 text-gray-500">
              Sign in to continue your ElderCare journey.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                Login As
              </label>

              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#087F8C] focus:ring-2 focus:ring-[#087F8C]/20"
              >
                <option value="elderly">Elderly User</option>
                <option value="family">Family Member</option>
                <option value="caregiver">Caregiver</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#242A31]">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-4 outline-none focus:border-[#087F8C] focus:ring-2 focus:ring-[#087F8C]/20"
                />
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
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-12 outline-none focus:border-[#087F8C] focus:ring-2 focus:ring-[#087F8C]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-[#087F8C] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Error Message */}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087F8C] py-4 font-semibold text-white transition hover:bg-[#066b76]"
            >
              Sign In <ArrowRight size={19} />
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-bold text-[#087F8C] hover:underline"
            >
              Create Account
            </Link>
          </p>

          <div className="mt-8 text-center">
            <Link
              to="/"
              className="text-sm text-gray-500 hover:text-[#087F8C]"
            >
              ← Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login
