import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reviewsAPI } from '../services/api.js';
import { Star, MessageSquarePlus, ChevronLeft, ChevronRight } from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';
import StarRating from '../components/StarRating.jsx';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Form states
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const data = await reviewsAPI.getActive();
      setReviews(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!comment.trim()) newErrors.comment = 'Review message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const newReview = await reviewsAPI.create({
        name,
        rating,
        comment,
      });

      // Update local state list
      setReviews((prev) => [newReview, ...prev]);
      setSubmitted(true);
      setName('');
      setRating(5);
      setComment('');
      setErrors({});
      setTimeout(() => {
        setSubmitted(false);
        setShowForm(false);
      }, 3000);
    } catch (err) {
      console.error(err);
    }
  };

  // Calculate average rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '4.8';

  return (
    <section id="reviews" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            Guest Feedback
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-serif text-white tracking-tight">
            Loved By <span className="text-gold-gradient">Our Regular Guests</span>
          </h2>
        </div>

        {/* Rating Metrics & Action */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 p-6 rounded-2xl bg-white/3 border border-white/5">
          <div className="flex items-center gap-4">
            <span className="text-5xl font-black font-serif text-white">{averageRating}</span>
            <div>
              <div className="flex text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-5 h-5 fill-primary ${i < Math.round(parseFloat(averageRating)) ? '' : 'opacity-30'}`} />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-wider">Average Customer Rating ({reviews.length} reviews)</p>
            </div>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            Write A Review
          </button>
        </div>

        {/* Write a Review Form Panel */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <GlassCard hover={false} className="p-6 border border-primary/20 bg-white/3">
                <h3 className="text-lg font-bold font-serif text-white mb-4">Share Your Dining Experience</h3>
                
                {submitted ? (
                  <div className="text-center py-6">
                    <p className="text-emerald-400 font-bold text-lg">🎉 Thank you for your review!</p>
                    <p className="text-xs text-gray-400 mt-1">Your feedback helps us serve you better every day.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Your Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Priyal Sen"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={`w-full p-2.5 rounded-lg bg-white/5 border text-sm text-white focus:outline-none focus:border-primary ${
                            errors.name ? 'border-red-500' : 'border-white/10'
                          }`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Your Rating</label>
                        <StarRating rating={rating} onRatingChange={setRating} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Review Message</label>
                      <textarea
                        placeholder="Write details about the taste of the food, packaging, seating comfort, or service..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows={3}
                        className={`w-full p-2.5 rounded-lg bg-white/5 border text-sm text-white focus:outline-none focus:border-primary ${
                          errors.comment ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.comment && <p className="text-red-500 text-xs mt-1">{errors.comment}</p>}
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Submit Review
                    </button>
                  </form>
                )}
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials Slideshow */}
        {loading ? (
          <div className="text-center text-gray-500">Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div className="text-center text-gray-500">No reviews published yet. Be the first to add one!</div>
        ) : (
          <div className="relative p-6 sm:p-12 rounded-3xl border border-white/5 bg-white/2 max-w-4xl mx-auto">
            {/* Slide item */}
            <div className="flex flex-col items-center text-center space-y-6">
              {/* Profile Avatar */}
              <img
                src={reviews[activeIndex].avatar || 'https://api.dicebear.com/7.x/adventurer/svg?seed=Guest'}
                alt={reviews[activeIndex].name}
                className="w-20 h-20 rounded-full border-2 border-primary bg-zinc-800"
              />

              {/* Stars */}
              <div className="flex text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 fill-primary ${i < reviews[activeIndex].rating ? '' : 'opacity-25'}`} />
                ))}
              </div>

              {/* Review Testimonial text */}
              <p className="text-lg md:text-xl font-medium font-serif italic text-gray-200 leading-relaxed max-w-2xl">
                "{reviews[activeIndex].comment}"
              </p>

              {/* Reviewer Name */}
              <div>
                <h4 className="text-white font-bold text-base">{reviews[activeIndex].name}</h4>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">Verified Customer</p>
              </div>
            </div>

            {/* Slider Navigation arrows */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full border border-white/10 hover:border-primary text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full border border-white/10 hover:border-primary text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;
