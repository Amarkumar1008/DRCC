import React from "react";
import { Star, ExternalLink } from "lucide-react";

function CollegeCard({ college }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* College Image */}
      <img
        src={college.image}
        alt={college.name}
        className="w-full h-40 object-cover"
      />

      {/* Card Content */}
      <div className="p-4 flex flex-col h-full">
        {/* Name */}
        <h3 className="text-lg font-bold text-gray-800">{college.name}</h3>

        {/* Location */}
        <p className="text-sm text-gray-600">
          {college.city}, {college.state}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-yellow-500">
          <Star size={16} fill="currentColor" />
          <span className="text-sm font-semibold">{college.rating}</span>
        </div>

        {/* CTA Button */}
        {college.website && (
          <a
            href={college.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-xl shadow hover:scale-105 hover:from-blue-700 hover:to-indigo-700 transition duration-200"
          >
            Visit Website
            <ExternalLink size={16} className="ml-2" />
          </a>
        )}
      </div>
    </div>
  );
}

export default CollegeCard;
