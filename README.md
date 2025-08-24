College-Khoj Registration Portal

A fully functional Student Registration Portal for colleges built with React, TailwindCSS, Framer Motion, and Supabase for database & file storage. Includes file uploads for marksheets and payment mode selection.

Table of Contents

Features

Tech Stack

Prerequisites

Project Setup

Frontend Setup

Backend Setup

Supabase Setup

Environment Variables

Running the Project

Troubleshooting

License

Features

User-friendly registration form with personal, course, and college info.

Upload 10th, 12th, and entrance exam marksheets.

Payment mode selection: UPI, Credit/Debit, Net Banking, Cash.

Responsive UI with TailwindCSS and Framer Motion animations.

Supabase database integration for storing student & registration info.

Supabase Storage integration for file uploads.

Real-time success and error feedback.

Tech Stack

Frontend: React, TailwindCSS, Framer Motion, Lucide Icons

Backend: Node.js (optional, if you want API layer)

Database & Storage: Supabase (PostgreSQL + Storage)

Version Control: Git

Prerequisites

Node.js v18+

npm / yarn

Supabase account

Project Setup
Frontend Setup

Clone the repo:

git clone https://github.com/yourusername/college-khoj.git
cd college-khoj/my-project


Install dependencies:

npm install


Start development server:

npm run dev

Backend Setup (Optional)

If you use a Node.js backend:

Navigate to backend folder:

cd college-khoj-backend


Install dependencies:

npm install express cors multer dotenv


Start backend server:

node server.js

Supabase Setup

Create a Supabase project: https://app.supabase.io

Create Tables:

students table:

Column	Type	Notes
id	uuid	Primary key, auto-generated
name	text	not null
email	text	not null
phone	text	not null

registrations table:

Column	Type	Notes
id	uuid	Primary key, auto-generated
student_id	uuid	Foreign key → students.id
course_id	text	not null
college_id	text	not null
budget	numeric	not null
hostel	boolean	not null
payment_mode	text	not null
marksheet_10	text	file path
marksheet_12	text	file path
entrance_exam	text	file path

Create a Supabase Storage bucket called marksheets. Set public/private based on your requirements.

Environment Variables

Create a .env file in the frontend root:

VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key


Create a supabaseClient.js:

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

Running the Project

Start frontend:

npm run dev


Optional: Start backend:

node server.js


Open http://localhost:5173
 (or the port shown in terminal) to access the registration form.

Fill in the form and check Supabase dashboard for inserted data and uploaded files.

Troubleshooting

Supabase Upload Fails: Check bucket permissions and .env values.

Registration Failed Alert: Open browser console to see detailed Supabase error.

Module Errors: Run npm install or npm install --legacy-peer-deps if using React 19+.

File Upload Issues: Ensure files are <10MB (Supabase free tier limit).

License

MIT License © 2025 Amar Kumar