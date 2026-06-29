import React, { useState } from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating, onRatingChange }) => {
  const [hover, setHover] = useState(null);

  return (
    <div className="flex items-center gap-1 mt-1">
      {Array.from({ length: 5 }).map((_, index) => {
        const ratingValue = index + 1;

        return (
          <button
            type="button"
            key={ratingValue}
            onClick={() => onRatingChange(ratingValue)}
            onMouseEnter={() => setHover(ratingValue)}
            onMouseLeave={() => setHover(null)}
            className="p-1 focus:outline-none transition-transform hover:scale-110 cursor-pointer"
          >
            <Star
              className={`w-6 h-6 transition-colors ${
                ratingValue <= (hover || rating)
                  ? 'fill-primary text-primary'
                  : 'text-gray-600 fill-transparent'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
