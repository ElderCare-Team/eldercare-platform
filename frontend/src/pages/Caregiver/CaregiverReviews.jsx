
import { useState } from "react";
import {
  Star,
  MessageSquare,
  ThumbsUp,
  Calendar,
  User,
} from "lucide-react";

function CaregiverReviews() {
  const [filter, setFilter] = useState("All");

  const reviews = [
    {
      id: 1,
      name: "Ananya Sharma",
      date: "02 Dec 2026",
      rating: 5,
      category: "Excellent",
      comment:
        "Very kind and caring. The caregiver was punctual and helped my father with his daily activities.",
    },
    {
      id: 2,
      name: "Ramesh Kumar",
      date: "28 Nov 2026",
      rating: 4,
      category: "Good",
      comment:
        "Good service and communication. Overall, I am satisfied with the care provided.",
    },
    {
      id: 3,
      name: "Lakshmi Devi",
      date: "24 Nov 2026",
      rating: 5,
      category: "Excellent",
      comment:
        "Very professional and patient. I would definitely recommend this caregiver.",
    },
    {
      id: 4,
      name: "Suresh Rao",
      date: "19 Nov 2026",
      rating: 3,
      category: "Average",
      comment:
        "The service was satisfactory, but punctuality could be improved.",
    },
  ];

  const averageRating =
    reviews.reduce((sum, review) => sum + review.rating, 0) /
    reviews.length;

  const filteredReviews =
    filter === "All"
      ? reviews
      : reviews.filter((review) => review.rating === Number(filter));

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => review.rating === rating).length,
  }));

  const StarRating = ({ rating }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={17}
          className={
            star <= rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-5 md:p-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#171A1F]">
            Reviews & Ratings
          </h1>
          <p className="mt-2 text-gray-600">
            See what elderly users and families say about your care services.
          </p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-[#242A31] p-6 text-white">
            <p className="text-gray-300">Overall Rating</p>

            <h2 className="mt-3 text-5xl font-bold">
              {averageRating.toFixed(1)}
              <span className="text-xl text-gray-300"> / 5</span>
            </h2>

            <div className="mt-3">
              <StarRating rating={Math.round(averageRating)} />
            </div>

            <p className="mt-3 text-sm text-gray-300">
              Based on {reviews.length} sample reviews
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Total Reviews</p>
              <MessageSquare className="text-[#087F8C]" />
            </div>

            <h2 className="mt-5 text-4xl font-bold text-[#171A1F]">
              {reviews.length}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Feedback received
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Positive Reviews</p>
              <ThumbsUp className="text-green-600" />
            </div>

            <h2 className="mt-5 text-4xl font-bold text-[#171A1F]">
              {Math.round(
                (reviews.filter((r) => r.rating >= 4).length /
                  reviews.length) *
                  100
              )}%
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Ratings of 4 stars or above
            </p>
          </div>
        </div>

        <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold text-[#171A1F]">
            Rating Breakdown
          </h2>

          <div className="space-y-4">
            {ratingCounts.map((item) => (
              <div
                key={item.rating}
                className="flex items-center gap-4"
              >
                <span className="w-12 text-sm font-medium text-gray-600">
                  {item.rating} Stars
                </span>

                <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-yellow-400"
                    style={{
                      width: `${
                        (item.count / reviews.length) * 100
                      }%`,
                    }}
                  />
                </div>

                <span className="w-6 text-sm text-gray-500">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[#171A1F]">
                Customer Feedback
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Reviews from your clients.
              </p>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#087F8C]"
            >
              <option value="All">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>

          <div className="space-y-5">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-gray-100 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-[#087F8C]">
                      <User size={22} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#171A1F]">
                        {review.name}
                      </h3>

                      <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                        <Calendar size={13} />
                        {review.date}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <StarRating rating={review.rating} />
                    <p className="mt-1 text-xs text-gray-500">
                      {review.category}
                    </p>
                  </div>
                </div>

                <p className="mt-4 leading-relaxed text-gray-600">
                  {review.comment}
                </p>
              </div>
            ))}

            {filteredReviews.length === 0 && (
              <p className="py-8 text-center text-gray-500">
                No reviews available for this rating.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default CaregiverReviews;
