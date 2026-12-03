
import Navbar from '../../components/layout/Navbar'
import {
  HeartHandshake,
  ShieldCheck,
  Clock,
  Stethoscope,
  ShoppingBasket,
  Users,
  ArrowRight,
  CheckCircle,
  Phone,
  MapPin
} from 'lucide-react'
import { Link } from 'react-router-dom'

function Landing() {
  const services = [
    {
      icon: Stethoscope,
      title: 'Hospital Assistance',
      description: 'Reliable support for hospital visits and doctor appointments.'
    },
    {
      icon: HeartHandshake,
      title: 'Personal Care',
      description: 'Daily assistance and compassionate personal support.'
    },
    {
      icon: ShoppingBasket,
      title: 'Medicine & Grocery',
      description: 'Help with medicine collection and essential shopping.'
    },
    {
      icon: Users,
      title: 'Companionship',
      description: 'Friendly caregivers to provide company and emotional support.'
    }
  ]

  const features = [
    'AI-powered caregiver recommendations',
    'Verified caregiver profiles',
    'Transparent cost estimation',
    'Multilingual voice assistance',
    'Real-time booking updates'
  ]

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28"
      >
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#087F8C]/10 px-4 py-2 text-sm font-semibold text-[#087F8C]">
            <HeartHandshake size={18} />
            Compassionate Care, Powered by AI
          </div>

          <h1 className="text-4xl font-bold leading-tight text-[#171A1F] md:text-6xl">
            Care That Feels Like{' '}
            <span className="text-[#087F8C]">Family.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Give your loved ones the care they deserve. Discover trusted
            caregivers, book personalized services, and stay connected
            with your family through one intelligent platform.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-7 py-4 font-semibold text-white transition hover:bg-[#066b76]"
            >
              Find a Caregiver <ArrowRight size={20} />
            </Link>

            <a
              href="#services"
              className="rounded-xl border-2 border-[#242A31] px-7 py-4 font-semibold text-[#171A1F] transition hover:bg-[#242A31] hover:text-white"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <ShieldCheck className="text-[#087F8C]" size={20} />
              Trusted Care
            </span>

            <span className="flex items-center gap-2">
              <Clock className="text-[#087F8C]" size={20} />
              Flexible Booking
            </span>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative">
          <div className="rounded-3xl bg-[#242A31] p-5 md:p-8">
            <div className="rounded-2xl bg-[#F5F3EE] p-6 md:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Welcome to</p>
                  <h2 className="text-2xl font-bold text-[#171A1F]">
                    ElderCare
                  </h2>
                </div>
                <div className="rounded-xl bg-[#087F8C] p-3 text-white">
                  <HeartHandshake size={30} />
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-[#087F8C]/10 p-5">
                <p className="font-semibold text-[#171A1F]">
                  Your loved ones deserve the best care.
                </p>
                <p className="mt-2 text-sm text-gray-600">
                  Find the right caregiver for every need.
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                  <Stethoscope className="text-[#087F8C]" size={26} />
                  <div>
                    <p className="font-semibold">Medical Assistance</p>
                    <p className="text-xs text-gray-500">Doctor visits and support</p>
                  </div>
                  <CheckCircle className="ml-auto text-[#087F8C]" />
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                  <Users className="text-[#087F8C]" size={26} />
                  <div>
                    <p className="font-semibold">Personal Care</p>
                    <p className="text-xs text-gray-500">Daily care and companionship</p>
                  </div>
                  <CheckCircle className="ml-auto text-[#087F8C]" />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-4 hidden rounded-xl bg-[#087F8C] p-4 text-white shadow-lg sm:block">
            <p className="font-bold">Care with compassion</p>
            <p className="text-xs">Every day, every moment.</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-[#087F8C]">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#171A1F] md:text-4xl">
              Care for Every Need
            </h2>
            <p className="mt-4 text-gray-600">
              Personalized assistance designed to make everyday life
              easier, safer, and more comfortable for elderly people.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-100 bg-[#F5F3EE] p-7 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-[#087F8C]/10 p-4 text-[#087F8C]">
                    <Icon size={30} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[#171A1F]">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-600">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div className="rounded-3xl bg-[#242A31] p-8 text-white md:p-12">
            <HeartHandshake size={55} className="mb-6 text-[#087F8C]" />
            <h2 className="text-3xl font-bold">
              More Than Care. It's About Trust.
            </h2>
            <p className="mt-5 leading-7 text-gray-300">
              We bring families and caregivers together through
              intelligent technology and compassionate service.
            </p>
          </div>

          <div>
            <p className="font-semibold uppercase tracking-widest text-[#087F8C]">
              Why ElderCare?
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#171A1F]">
              Intelligent Care Management for Your Family
            </h2>

            <div className="mt-7 space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="shrink-0 text-[#087F8C]" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="bg-[#087F8C] px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold md:text-4xl">
          Your Family Deserves Peace of Mind.
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-white/80">
          Start your ElderCare journey today and discover reliable
          assistance for your loved ones.
        </p>

        <Link
          to="/register"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#F5F3EE] px-8 py-4 font-bold text-[#171A1F] hover:bg-white"
        >
          Get Started <ArrowRight size={20} />
        </Link>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-white/80">
          <Phone size={17} />
          We're here to help your family
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171A1F] px-6 py-10 text-[#F5F3EE]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold">
              Elder<span className="text-[#087F8C]">Care</span>
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Intelligent care. Compassionate hearts.
            </p>
          </div>

          <div className="text-sm text-gray-400">
            <p>AI-Powered ElderCare Service Booking Platform</p>
            <p className="mt-2">© 2026 ElderCare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
