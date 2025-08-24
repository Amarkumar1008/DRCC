import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import colleges from "../data/colleges";
import CollegeCard from "./CollegeCard";

const COURSE_TABS = ["All", "B.Tech", "MBA", "MBBS", "BCA", "BBA", "LLB", "B.Sc"];

const PopularColleges = () => {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(6); // mobile-first

  const popularList = useMemo(() => {
    const list =
      active === "All"
        ? [...colleges]
        : colleges.filter((c) => c.courses.includes(active));
    return list.sort((a, b) => b.rating - a.rating);
  }, [active]);

  const showMore = () => setVisible((v) => v + 6);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      {/* Heading */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="text-orange-500" />
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Popular Colleges
          </h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-4 flex gap-2 flex-wrap">
        {COURSE_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActive(tab);
              setVisible(6);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border
              ${
                active === tab
                  ? "bg-blue-600 text-white border-blue-600 shadow"
                  : "bg-white text-gray-700 hover:bg-blue-50 border-gray-200"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {popularList.slice(0, visible).map((college, i) => (
          <motion.div
            key={college.id}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, delay: i * 0.03 }}
            className="hover:scale-[1.02] transition-transform"
          >
            <CollegeCard college={college} />
          </motion.div>
        ))}
      </motion.div>

      {/* Show more */}
      {visible < popularList.length && (
        <div className="flex justify-center mt-6">
          <button
            onClick={showMore}
            className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Show More
          </button>
        </div>
      )}

      {/* Empty state */}
      {popularList.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No colleges found for this course.
        </p>
      )}
    </section>
  );
};

export default PopularColleges;
