import express from "express";
import cors from "cors";
import multer from "multer";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Supabase client
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Multer setup for file uploads
const upload = multer({ storage: multer.memoryStorage() });

// Registration route
app.post("/register", upload.fields([
  { name: "marksheet10" },
  { name: "marksheet12" },
  { name: "entranceExam" }
]), async (req, res) => {
  try {
    const { name, email, phone, course, budget, collegeType, hostel, paymentMode } = req.body;

    // 1️⃣ Insert student
    const { data: student, error: studentError } = await supabase
      .from("students")
      .insert([{ name, email, phone }])
      .select()
      .single();

    if (studentError) throw studentError;

    const studentId = student.id;

    // 2️⃣ Upload files
    const uploadFile = async (file, folder) => {
      if (!file) return null;
      const ext = file.originalname.split(".").pop();
      const fileName = `${studentId}_${folder}.${ext}`;
      const { data, error } = await supabase.storage
        .from("marksheets")
        .upload(fileName, file.buffer, { contentType: file.mimetype });
      if (error) throw error;
      return data.path;
    };

    const path10 = await uploadFile(req.files["marksheet10"]?.[0], "10th");
    const path12 = await uploadFile(req.files["marksheet12"]?.[0], "12th");
    const pathEntrance = await uploadFile(req.files["entranceExam"]?.[0], "entrance");

    // 3️⃣ Insert registration info
    const { error: regError } = await supabase
      .from("registrations")
      .insert([{
        student_id: studentId,
        course_id: course,
        college_id: collegeType,
        budget,
        hostel: hostel === "With Hostel",
        payment_mode: paymentMode,
        marksheet_10: path10,
        marksheet_12: path12,
        entrance_exam: pathEntrance
      }]);

    if (regError) throw regError;

    res.json({ success: true });

  } catch (err) {
    console.error("Registration failed:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
