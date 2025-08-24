import React, { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

const Filters = ({ onFilter }) => {
  const [college, setCollege] = useState("");
  const [course, setCourse] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState("");
  const [type, setType] = useState("");

  const handleApplyFilters = () => {
    onFilter({ college, course, location, rating, type });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white shadow-xl rounded-2xl p-6 sm:p-8 mb-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 border-b pb-3">
        <SlidersHorizontal className="text-blue-600" size={22} />
        <h2 className="text-xl font-bold text-gray-800">Refine Your Search</h2>
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* College Filter */}
        <input
          type="text"
          placeholder="🔍 Search college name"
          className="border border-gray-300 p-3 rounded-xl w-full text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={college}
          onChange={(e) => setCollege(e.target.value)}
        />

        {/* Course Filter */}
        <select
          className="border border-gray-300 p-3 rounded-xl w-full text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="">🎓 All Courses</option>
          <option value="B.Tech">B.Tech</option>
          <option value="BCA">BCA</option>
          <option value="BBA">BBA</option>
          <option value="MBA">MBA</option>
          <option value="MBBS">MBBS</option>
          <option value="LLB">LLB</option>
          <option value="B.Sc">B.Sc</option>
          <option value="BA">BA</option>
          <option value="M.Tech">M.Tech</option>
          <option value="PhD">PhD</option>
        </select>

        {/* Location Filter */}
        <input
          type="text"
          placeholder="📍 Enter city/state"
          className="border border-gray-300 p-3 rounded-xl w-full text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {/* Rating Filter */}
        <select
          className="border border-gray-300 p-3 rounded-xl w-full text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">⭐ All Ratings</option>
          <option value="4.5">⭐ 4.5+</option>
          <option value="4.0">⭐ 4.0+</option>
          <option value="3.5">⭐ 3.5+</option>
        </select>

        {/* College Type Filter */}
        <select
          className="border border-gray-300 p-3 rounded-xl w-full text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">🏫 All Types</option>
          <option value="Government">Government</option>
          <option value="Private">Private</option>
          <option value="Deemed">Deemed</option>
          <option value="Autonomous">Autonomous</option>
        </select>
      </div>

      {/* Apply Button */}
      <div className="mt-8 flex justify-center sm:justify-end">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-all"
          onClick={handleApplyFilters}
        >
          Apply Filters
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Filters;
