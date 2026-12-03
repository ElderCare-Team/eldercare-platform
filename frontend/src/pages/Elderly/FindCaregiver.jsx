
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  MapPin,
  Star,
  Clock,
  ShieldCheck,
  Heart,
  Filter,
  ArrowLeft,
  CalendarDays,
  SlidersHorizontal
} from 'lucide-react'

const caregivers = [
  {
    id: 1,
    name: 'Ananya Sharma',
    role: 'Certified Elderly Caregiver',
    experience: '5 years experience',
    rating: 4.9,
    reviews: 124,
    location: 'Rajahmundry',
    price: 500,
    specialization: 'Personal Care',
    availability: 'Available',
    initials: 'AS',
    color: 'bg-teal-100 text-teal-700'
  },
  {
    id: 2,
    name: 'Priya Reddy',
    role: 'Senior Care Specialist',
    experience: '7 years experience',
    rating: 4.8,
    reviews: 98,
    location: 'Amalapuram',
    price: 600,
    specialization: 'Medical Assistance',
    availability: 'Available',
    initials: 'PR',
    color: 'bg-orange-100 text-orange-700'
  },
  {
    id: 3,
    name: 'Rahul Kumar',
    role: 'Home Care Assistant',
    experience: '4 years experience',
    rating: 4.7,
    reviews: 86,
    location: 'Kakinada',
    price: 450,
    specialization: 'Daily Assistance',
    availability: 'Busy',
    initials: 'RK',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    id: 4,
    name: 'Lakshmi Devi',
    role: 'Elderly Support Professional',
    experience: '6 years experience',
    rating: 4.9,
    reviews: 112,
    location: 'Rajahmundry',
    price: 550,
    specialization: 'Companionship',
    availability: 'Available',
    initials: 'LD',
    color: 'bg-purple-100 text-purple-700'
  }
]

function FindCaregiver() {
  const [search, setSearch] = useState('')
  const [specialization, setSpecialization] = useState('All')
  const [sortBy, setSortBy] = useState('Recommended')
  const [favorites, setFavorites] = useState([])

  const filteredCaregivers = caregivers
    .filter((caregiver) => {
      const matchesSearch =
        caregiver.name.toLowerCase().includes(search.toLowerCase()) ||
        caregiver.location.toLowerCase().includes(search.toLowerCase()) ||
        caregiver.specialization.toLowerCase().includes(search.toLowerCase())

      const matchesSpecialization =
        specialization === 'All' ||
        caregiver.specialization === specialization

      return matchesSearch && matchesSpecialization
    })
    .sort((a, b) => {
      if (sortBy === 'Highest Rated') return b.rating - a.rating
      if (sortBy === 'Lowest Price') return a.price - b.price

      if (sortBy === 'Most Experienced') {
        return parseInt(b.experience) - parseInt(a.experience)
      }

      return b.rating - a.rating
    })

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F3EE]">

      {/* Header */}
      <header className="flex items-center justify-between border-b bg-white px-6 py-5 md:px-10">
        <div>
          <Link
            to="/elderly/dashboard"
            className="mb-2 flex items-center gap-2 text-sm text-gray-500 hover:text-[#087F8C]"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <h1 className="text-2xl font-bold text-[#171A1F]">
            Find Caregiver
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Find trusted professionals for your care needs.
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-xl bg-[#E6F5F4] px-4 py-3 text-sm font-medium text-[#087F8C] sm:flex">
          <ShieldCheck size={20} />
          Verified Caregivers
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 md:px-10">

        {/* Welcome Banner */}
        <section className="mb-8 rounded-2xl bg-[#242A31] p-7 text-white md:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#20C5CE]">
            Your Care, Your Choice
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            Find the Right Caregiver for You
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-gray-300">
            Explore trusted caregivers who provide personal care,
            medical assistance and companionship.
          </p>
        </section>

        {/* Search */}
        <section className="mb-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Search className="text-[#087F8C]" size={21} />
            <h3 className="font-bold text-[#171A1F]">
              Search Caregivers
            </h3>
          </div>

          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={19}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, location or service..."
                className="w-full rounded-xl border border-gray-200 bg-[#FAFAF9] py-3 pl-12 pr-4 outline-none focus:border-[#087F8C]"
              />
            </div>

            <div className="flex items-center gap-3">
              <SlidersHorizontal size={19} className="text-gray-500" />

              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#087F8C] md:w-56"
              >
                <option value="All">All Services</option>
                <option value="Personal Care">Personal Care</option>
                <option value="Medical Assistance">Medical Assistance</option>
                <option value="Daily Assistance">Daily Assistance</option>
                <option value="Companionship">Companionship</option>
              </select>
            </div>
          </div>
        </section>

        {/* Results Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-[#171A1F]">
              Available Caregivers
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {filteredCaregivers.length} caregivers found
            </p>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#087F8C]"
          >
            <option>Recommended</option>
            <option>Highest Rated</option>
            <option>Lowest Price</option>
            <option>Most Experienced</option>
          </select>
        </div>

        {/* Caregiver Cards */}
        <div className="grid gap-5 lg:grid-cols-2">

          {filteredCaregivers.map((caregiver) => (
            <article
              key={caregiver.id}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold ${caregiver.color}`}
                  >
                    {caregiver.initials}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#171A1F]">
                      {caregiver.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {caregiver.role}
                    </p>

                    <div className="mt-2 flex items-center gap-1 text-sm">
                      <Star
                        size={15}
                        className="fill-yellow-400 text-yellow-400"
                      />

                      <span className="font-semibold text-[#171A1F]">
                        {caregiver.rating}
                      </span>

                      <span className="text-gray-400">
                        ({caregiver.reviews} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFavorite(caregiver.id)}
                  className="rounded-full bg-gray-50 p-3 text-gray-400 hover:bg-red-50 hover:text-red-500"
                  aria-label="Toggle favorite"
                >
                  <Heart
                    size={20}
                    className={
                      favorites.includes(caregiver.id)
                        ? 'fill-red-500 text-red-500'
                        : ''
                    }
                  />
                </button>
              </div>

              <div className="my-5 grid grid-cols-2 gap-4 border-y border-gray-100 py-5">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock size={17} className="text-[#087F8C]" />
                  {caregiver.experience}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={17} className="text-[#087F8C]" />
                  {caregiver.location}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Heart size={17} className="text-[#087F8C]" />
                  {caregiver.specialization}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <ShieldCheck size={17} className="text-[#087F8C]" />
                  Profile listed
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-2xl font-bold text-[#171A1F]">
                    ₹{caregiver.price}

                    <span className="text-sm font-normal text-gray-500">
                      {' '}/ hour
                    </span>
                  </p>

                  <span
                    className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${
                      caregiver.availability === 'Available'
                        ? 'text-green-600'
                        : 'text-orange-500'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-current" />
                    {caregiver.availability}
                  </span>
                </div>

                <Link
                  to={`/elderly/book-caregiver?caregiver=${caregiver.id}`}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${
                    caregiver.availability === 'Available'
                      ? 'bg-[#087F8C] hover:bg-[#066b76]'
                      : 'pointer-events-none bg-gray-400'
                  }`}
                >
                  <CalendarDays size={17} />
                  Book Now
                </Link>
              </div>

            </article>
          ))}

        </div>

        {/* No Results */}
        {filteredCaregivers.length === 0 && (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
            <Filter
              className="mx-auto mb-4 text-gray-400"
              size={35}
            />

            <h3 className="text-lg font-bold text-[#171A1F]">
              No caregivers found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or service filter.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setSpecialization('All')
              }}
              className="mt-5 rounded-xl bg-[#087F8C] px-5 py-3 font-semibold text-white"
            >
              Clear Filters
            </button>
          </div>
        )}

      </main>
    </div>
  )
}

export default FindCaregiver
