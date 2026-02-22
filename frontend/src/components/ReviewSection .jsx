import React, { useEffect, useState } from "react";
import axios from "axios";

const ReviewSection = ({ movieId }) => {
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Get Reviews
  const fetchReviews = async () => {
    try {
      const res = await axios.get(
        `/api/user/review/${movieId}`,
        { withCredentials: true }
      );
      setReviews(res.data.reviews);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [movieId]);

  // ✅ Submit Review
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!rating || !comment) {
      return alert("All fields required");
    }

    try {
      setLoading(true);

      await axios.post(
        "/api/user/createReview",
        { movieId, rating, comment },
        { withCredentials: true }
      );

      setRating("");
      setComment("");
      fetchReviews();

    } catch (error) {
      alert(error.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-16 bg-gray-900 p-8 rounded-3xl text-white">
      <h2 className="text-3xl font-bold mb-8">Reviews</h2>

      {/* ⭐ Review Form */}
      <form onSubmit={handleSubmit} className="mb-10">
        <div className="flex flex-col md:flex-row gap-4">

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="p-3 rounded-xl bg-gray-800 border border-gray-700"
          >
            <option value="">Select Rating</option>
            <option value="1">1 ⭐</option>
            <option value="2">2 ⭐</option>
            <option value="3">3 ⭐</option>
            <option value="4">4 ⭐</option>
            <option value="5">5 ⭐</option>
          </select>

          <input
            type="text"
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-gray-800 border border-gray-700"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>

      {/* ⭐ Review List */}
      <div className="space-y-6">
        {reviews.length === 0 && (
          <p className="text-gray-400">No reviews yet.</p>
        )}

        {reviews.map((review) => (
          <div
            key={review._id}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg"
          >
            <h4 className="font-semibold text-lg">
              {review.user?.name}
            </h4>

            <p className="text-yellow-400">
              {"⭐".repeat(review.rating)}
            </p>

            <p className="text-gray-300 mt-2">
              {review.comment}
            </p>

            <p className="text-xs text-gray-500 mt-3">
              {new Date(review.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;
