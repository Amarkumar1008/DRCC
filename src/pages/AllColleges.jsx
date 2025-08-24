import React, { useState } from "react";
import { colleges } from "../data/colleges";
import CollegeCard from "../components/CollegeCard";
import Filters from "../components/Filters";
import { motion } from "framer-motion";
import { Search, Star } from "lucide-react";

function AllColleges() {
  const [filteredColleges, setFilteredColleges] = useState(colleges);

  const handleFilter = (query) => {
    setFilteredColleges(
      colleges.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="text-center py-16 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">🌍 All Colleges in India</h1>
        <p className="mt-4 text-lg">Browse through 100+ top colleges with details</p>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto -mt-10 relative z-20 px-4">
        <div className="bg-white shadow-xl rounded-3xl p-6 md:p-8 border border-gray-100">
          <Filters onFilter={handleFilter} />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto mt-16 px-6">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
        >
          {filteredColleges.map((college, index) => (
            <motion.div
              key={college.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <CollegeCard college={college} />
              <span className="absolute -top-3 -left-3 bg-gradient-to-r from-blue-400 to-indigo-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md">
                #{index + 1}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default AllColleges;
