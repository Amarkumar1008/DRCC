import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  // Hero Ads
  const ads = [
    "🎓 Get Admission Guidance",
    "💰 Easy Education Loans",
    "🏫 500+ Colleges Listed",
    "📖 Free Career Counseling",
    "✨ Scholarships Available",
  ];
  const [currentAd, setCurrentAd] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setCurrentAd((prev) => (prev + 1) % ads.length), 3000);
    return () => clearInterval(interval);
  }, []);

  // Testimonials
  const testimonials = [
    { name: "Aman Kumar", text: "CollegeKhoj helped me find the best college within my budget. Highly recommended!" },
    { name: "Priya Singh", text: "I got a scholarship and guidance for admission — all thanks to this platform." },
    { name: "Rahul Sharma", text: "The platform is user-friendly and the guidance is excellent!" },
    { name: "Sneha Verma", text: "I applied to multiple colleges easily. Truly amazing service!" },
  ];
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length), 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-b from-purple-50 to-pink-50 text-gray-900">

      {/* HERO SECTION */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 lg:px-24">
        <div className="md:w-1/2 text-center md:text-left z-10">
          <motion.h1 initial={{ y: -20 }} animate={{ y: 0 }} transition={{ duration: 1 }} className="text-5xl md:text-6xl font-extrabold leading-snug mb-6">
            🎓 Find Your{" "}
            <span className="bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
              Dream College
            </span>
          </motion.h1>
          <motion.p initial={{ y: 20 }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="text-lg md:text-xl mb-8 text-gray-700 leading-relaxed">
            Discover top colleges, compare courses, fees, ratings, and loan options — all in one interactive platform. Your future starts here with confidence and clarity!
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button onClick={() => navigate("/colleges")} className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-lg hover:scale-105 transition">
              🔍 Explore Colleges
            </button>
            <button onClick={() => navigate("/enquiry")} className="px-8 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold shadow-lg hover:scale-105 transition">
              ✉️ Make an Enquiry
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
            <div className="bg-white px-6 py-4 rounded-2xl shadow-md text-center">
              <h3 className="text-4xl font-extrabold text-purple-500">500+</h3>
              <p className="font-semibold text-gray-700">Colleges Listed</p>
            </div>
            <div className="bg-white px-6 py-4 rounded-2xl shadow-md text-center">
              <h3 className="text-4xl font-extrabold text-pink-500">50k+</h3>
              <p className="font-semibold text-gray-700">Students Assisted</p>
            </div>
            <div className="bg-white px-6 py-4 rounded-2xl shadow-md text-center">
              <h3 className="text-4xl font-extrabold text-yellow-500">90%</h3>
              <p className="font-semibold text-gray-700">Placement Rate</p>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center relative">
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }} whileHover={{ scale: 1.05 }} className="bg-yellow-50 p-8 rounded-4xl shadow-2xl max-w-md w-full relative">
            <h3 className="text-3xl font-extrabold mb-5 text-center">📞 Contact Us</h3>
            <p className="text-lg font-semibold mb-6 text-center">
              Call:{" "}
              <a href="tel:8340254571" className="underline text-purple-700 hover:text-purple-900">
                8340254571
              </a>
            </p>
            <motion.div key={currentAd} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="p-6 rounded-2xl bg-white border text-center font-bold text-lg">
              {ads[currentAd]}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-6 md:px-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10">✨ Why Choose ?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Expert Guidance", desc: "Personalized advice to select the best colleges & courses." },
            { title: "Verified Colleges", desc: "Only verified colleges with official info & student reviews." },
            { title: "Loan Assistance", desc: "Guidance on education loans and financing options." },
            { title: "Scholarship Support", desc: "Access scholarships and financial aid programs easily." },
            { title: "Placement Help", desc: "Information about colleges with high placement records." },
            { title: "24/7 Support", desc: "Round-the-clock assistance for students at every step." },
          ].map((feature, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-2xl shadow-lg text-left">
              <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SATISFIED STUDENTS */}
      <section className="py-20 bg-gradient-to-r from-purple-100 to-pink-100 text-center">
        <h2 className="text-4xl font-extrabold mb-10">😊 Satisfied Students</h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {[
            { value: "50k+", label: "Happy Students" },
            { value: "500+", label: "Colleges Listed" },
            { value: "90%", label: "Placement Rate" },
            { value: "100+", label: "Expert Counselors" },
          ].map((counter, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-4xl font-extrabold text-purple-500">{counter.value}</h3>
              <p className="font-semibold text-gray-700">{counter.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="py-20 px-6 md:px-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10">🎓 Popular Courses</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {["Engineering", "Medical", "Management", "Law", "Arts & Design", "Science"].map((course, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-2xl shadow-lg font-semibold">
              {course}
            </motion.div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className="py-20 bg-purple-50 text-center">
        <h2 className="text-4xl font-extrabold mb-10">📅 Upcoming Events</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Webinar on Career Planning", date: "25 Aug 2025" },
            { title: "Scholarship Guidance Session", date: "05 Sep 2025" },
            { title: "College Admission Q&A", date: "15 Sep 2025" },
          ].map((event, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-2xl shadow-lg">
              <h3 className="font-bold mb-2">{event.title}</h3>
              <p className="text-gray-700">{event.date}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-20 px-6 md:px-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10">🏫 Our Partners</h2>
        <div className="flex flex-wrap justify-center items-center gap-10">
          {["Harvard", "MIT", "Stanford", "IIT", "Delhi University", "Oxford"].map((partner, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-2xl shadow-lg font-bold">
              {partner}
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-pink-50 text-center">
        <h2 className="text-4xl font-extrabold mb-10">💬 Testimonials</h2>
        <motion.div
          key={currentTestimonial}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg"
        >
          <p className="italic mb-4">“{testimonials[currentTestimonial].text}”</p>
          <h4 className="font-bold">- {testimonials[currentTestimonial].name}</h4>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-4xl font-extrabold mb-10">⚡ How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {["Search Colleges", "Compare Options", "Apply & Enquire"].map((step, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-6 border rounded-2xl shadow-md font-semibold">
              {step}
            </motion.div>
          ))}
        </div>
      </section>

      {/* SCHOLARSHIPS */}
      <section className="py-20 px-6 md:px-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10">🎁 Scholarships</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-8">
          We help students connect with available scholarships and financial aid programs to make education affordable.
        </p>
        <button className="px-8 py-4 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold shadow-lg hover:scale-105 transition">
          Explore Scholarships
        </button>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 md:px-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10">❓ FAQs</h2>
        <div className="max-w-4xl mx-auto text-left space-y-6">
          {[
            { q: "Is this platform free?", a: "Yes, browsing and comparing colleges is completely free." },
            { q: "Do you guarantee admission?", a: "We provide guidance and connect you with colleges, but admissions depend on eligibility." },
            { q: "Can I apply for multiple colleges?", a: "Yes, you can enquire and apply to multiple colleges at once." },
          ].map((faq, i) => (
            <div key={i} className="p-6 bg-white rounded-xl shadow-md">
              <h3 className="font-bold mb-2">{faq.q}</h3>
              <p className="text-gray-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 bg-white text-center px-6 md:px-16">
        <h2 className="text-4xl font-extrabold mb-6">ℹ️ About Us</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
          DRC2 is your trusted partner in finding the right college, course, and career path. We aim to simplify the admission process by providing verified information, expert guidance, and end-to-end support.
        </p>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 text-center bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <h2 className="text-4xl font-extrabold mb-6">📧 Stay Updated</h2>
        <p className="mb-6 text-lg">Subscribe to our newsletter for admission updates & scholarships.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input type="email" placeholder="Enter your email" className="px-6 py-3 rounded-full text-gray-900 w-72" />
          <button className="px-6 py-3 rounded-full bg-yellow-400 text-gray-900 font-bold hover:scale-105 transition">Subscribe</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center bg-gray-900 text-white">
        <p>© {new Date().getFullYear()} DRC2. All Rights Reserved.</p>
      </footer>

    </div>
  );
}
