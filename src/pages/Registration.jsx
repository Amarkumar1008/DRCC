import React, { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../supabaseClient";
import { Mail, Phone, User, BookOpen, DollarSign, Building2, Home, CreditCard } from "lucide-react";

function Registration() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    course: "", budget: "", collegeType: "", hostel: "", paymentMode: ""
  });
  const [files, setFiles] = useState({ marksheet10: null, marksheet12: null, entranceExam: null });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setFiles({ ...files, [e.target.name]: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Insert student info
      const { data: student, error: studentError } = await supabase
        .from("students")
        .insert([{ name: form.name, email: form.email, phone: form.phone }])
        .select()
        .single();
      if (studentError) throw studentError;

      const studentId = student.id;

      // Upload files
      const uploadFile = async (file, folder) => {
        if (!file) return null;
        const ext = file.name.split(".").pop();
        const fileName = `${studentId}_${folder}.${ext}`;
        const { data, error } = await supabase.storage.from("marksheets").upload(fileName, file);
        if (error) throw error;
        return data.path;
      };

      const path10 = await uploadFile(files.marksheet10, "10th");
      const path12 = await uploadFile(files.marksheet12, "12th");
      const pathEntrance = await uploadFile(files.entranceExam, "entrance");

      // Insert registration info
      const { error: regError } = await supabase.from("registrations").insert([{
        student_id: studentId,
        course_id: form.course,
        college_id: form.collegeType,
        budget: form.budget,
        hostel: form.hostel === "With Hostel",
        payment_mode: form.paymentMode,
        marksheet_10: path10,
        marksheet_12: path12,
        entrance_exam: pathEntrance
      }]);
      if (regError) throw regError;

      // Reset & success
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", course: "", budget: "", collegeType: "", hostel: "", paymentMode: "" });
      setFiles({ marksheet10: null, marksheet12: null, entranceExam: null });
      setTimeout(() => setSuccess(false), 4000);
    } catch (error) {
      console.error("Registration failed:", error.message);
      alert("Registration failed! Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-green-200 flex items-center justify-center px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
        className="w-full max-w-5xl bg-white/90 backdrop-blur-md p-12 rounded-3xl shadow-2xl border border-white/30">

        <div className="text-center mb-10">
          <h2 className="text-5xl font-extrabold text-green-700">🎓 Student Registration</h2>
          <p className="text-gray-700 mt-3 text-lg">Join us and start your journey towards your dream college 🚀</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Personal Info */}
          <motion.div className="grid md:grid-cols-3 gap-4">
            {["name","email","phone"].map((f,i) => (
              <div key={i} className="relative">
                {f==="name" && <User className="absolute left-3 top-3 text-green-500" size={22}/>}
                {f==="email" && <Mail className="absolute left-3 top-3 text-green-500" size={22}/>}
                {f==="phone" && <Phone className="absolute left-3 top-3 text-green-500" size={22}/>}
                <input type={f==="email"?"email":f==="phone"?"tel":"text"} name={f} value={form[f]} onChange={handleChange}
                  placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
                  className="w-full pl-12 p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-400 outline-none transition shadow-sm bg-white" required/>
              </div>
            ))}
          </motion.div>

          {/* Course & College Info */}
          <motion.div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <BookOpen className="absolute left-3 top-3 text-green-500" size={22}/>
              <select name="course" value={form.course} onChange={handleChange} required
                className="w-full pl-12 p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-400 outline-none transition shadow-sm bg-white">
                <option value="">Select Course</option>
                <option value="B.Tech">B.Tech</option>
                <option value="BCA">BCA</option>
                <option value="BBA">BBA</option>
                <option value="MBA">MBA</option>
              </select>
            </div>

            <div className="relative">
              <Building2 className="absolute left-3 top-3 text-green-500" size={22}/>
              <select name="collegeType" value={form.collegeType} onChange={handleChange} required
                className="w-full pl-12 p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-400 outline-none transition shadow-sm bg-white">
                <option value="">Select College Type</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
            </div>

            <div className="relative">
              <DollarSign className="absolute left-3 top-3 text-green-500" size={22}/>
              <input type="number" name="budget" value={form.budget} onChange={handleChange} placeholder="Budget (INR)" required
                className="w-full pl-12 p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-400 outline-none transition shadow-sm bg-white"/>
            </div>

            <div className="relative">
              <Home className="absolute left-3 top-3 text-green-500" size={22}/>
              <select name="hostel" value={form.hostel} onChange={handleChange} required
                className="w-full pl-12 p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-400 outline-none transition shadow-sm bg-white">
                <option value="">College Preference</option>
                <option value="With Hostel">With Hostel</option>
                <option value="Without Hostel">Without Hostel</option>
              </select>
            </div>
          </motion.div>

          {/* Marksheets Upload */}
          <motion.div className="space-y-4">
            {["marksheet10","marksheet12","entranceExam"].map((f,i) => (
              <div key={i} className="flex flex-col">
                <label className="font-semibold text-gray-700">{f==="marksheet10"?"Upload 10th Marksheets":f==="marksheet12"?"Upload 12th Marksheets":"Upload Entrance Exam"}</label>
                <input type="file" name={f} onChange={handleFileChange} className="w-full p-2 rounded-xl border border-green-300" required={f!=="entranceExam"}/>
              </div>
            ))}
          </motion.div>

          {/* Payment Mode */}
          <motion.div className="relative">
            <CreditCard className="absolute left-3 top-3 text-green-500" size={22}/>
            <select name="paymentMode" value={form.paymentMode} onChange={handleChange} required
              className="w-full pl-12 p-3 rounded-xl border border-green-300 focus:ring-2 focus:ring-green-400 outline-none transition shadow-sm bg-white">
              <option value="">Select Payment Mode</option>
              <option value="UPI">UPI</option>
              <option value="Credit/Debit Card">Credit/Debit Card</option>
              <option value="Net Banking">Net Banking</option>
              <option value="Cash">Cash</option>
            </select>
          </motion.div>

          <motion.button type="submit" disabled={loading} whileHover={{scale:1.05}} whileTap={{scale:0.95}}
            className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white p-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition text-lg">
            {loading ? "⏳ Registering..." : "🚀 Register Now"}
          </motion.button>

        </form>

        {success && <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
          className="mt-6 p-4 text-green-800 bg-green-200/70 border border-green-400 rounded-2xl text-center font-medium">
          ✅ Registration successful! Welcome aboard 🎉
        </motion.div>}
      </motion.div>
    </div>
  );
}

export default Registration;
