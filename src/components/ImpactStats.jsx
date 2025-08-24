import { GraduationCap, MapPin, Star, Briefcase } from "lucide-react";
import { useEffect, useState } from "react";

function Counter({ end, duration }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 50);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.ceil(start));
      }
    }, 50);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}+</span>;
}

export default function ImpactStats() {
  return (
    <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 py-20 mt-24 rounded-3xl shadow-inner">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12">
          📊 Our Impact
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Stat 1 */}
          <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
            <GraduationCap className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-gray-900">
              <Counter end={100} duration={1500} />
            </h3>
            <p className="text-gray-600 mt-2">Colleges Listed</p>
          </div>

          {/* Stat 2 */}
          <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
            <MapPin className="w-10 h-10 text-purple-600 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-gray-900">
              <Counter end={50} duration={1500} />
            </h3>
            <p className="text-gray-600 mt-2">Cities Covered</p>
          </div>

          {/* Stat 3 */}
          <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
            <Star className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-gray-900">
              <Counter end={5000} duration={2000} />
            </h3>
            <p className="text-gray-600 mt-2">Students Helped</p>
          </div>

          {/* Stat 4 */}
          <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition">
            <Briefcase className="w-10 h-10 text-green-600 mx-auto mb-3" />
            <h3 className="text-3xl font-extrabold text-gray-900">
              <Counter end={1000} duration={1800} />
            </h3>
            <p className="text-gray-600 mt-2">Placements Guided</p>
          </div>
        </div>
      </div>
    </div>
  );
}
