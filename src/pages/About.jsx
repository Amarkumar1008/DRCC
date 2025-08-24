import React from "react";
import { GraduationCap, Target, Users } from "lucide-react";

function About() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-blue-600">About College Khojo</h2>
        <p className="mt-3 text-gray-600 text-lg">
          Helping students discover the right college for their future.
        </p>
      </div>

      {/* Mission Section */}
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <GraduationCap size={40} className="text-blue-600 mb-3" />
          <h3 className="text-xl font-semibold">Who We Are</h3>
          <p className="mt-2 text-gray-600 text-sm">
            College Khojo is a student-focused platform that simplifies the
            search for the best colleges based on ratings, fees, and programs.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <Target size={40} className="text-green-600 mb-3" />
          <h3 className="text-xl font-semibold">Our Mission</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Our mission is to make the admission journey easier by providing
            transparent, reliable, and up-to-date information about colleges.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <Users size={40} className="text-purple-600 mb-3" />
          <h3 className="text-xl font-semibold">Why Choose Us</h3>
          <p className="mt-2 text-gray-600 text-sm">
            Trusted by students and parents, we empower you with insights to
            make confident decisions for your academic career.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
