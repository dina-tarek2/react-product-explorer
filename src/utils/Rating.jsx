import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function Rating({ rate }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        if (rate >= star) {
          return <FaStar key={star} className="text-yellow-400" />;
        }

        if (rate >= star - 0.5) {
          return <FaStarHalfAlt key={star} className="text-yellow-400" />;
        }

        return <FaRegStar key={star} className="text-gray-300" />;
      })}

      <span className="ml-2 text-sm text-gray-600"> ({rate})</span>
    </div>
  );
}
