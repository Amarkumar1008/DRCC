import React from "react";
import { colleges } from "../data/colleges";

const FeaturedColleges = () => {
  const featuredColleges = colleges.filter((c) => c.featured);

  return (
    <div className="my-10 px-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        ⭐ Top / Featured Colleges
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredColleges.map((college) => (
          <div
            key={college.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={college.image}
              alt={college.name}
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{college.name}</h3>
              <p className="text-gray-600">{college.location}</p>
              <p className="text-sm text-gray-500">{college.course}</p>
              <p className="text-yellow-500 font-bold">⭐ {college.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedColleges;
