// src/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://bggafczwhgpeogkifruz.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnZ2FmY3p3aGdwZW9na2lmcnV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNDI3NzksImV4cCI6MjA3MTYxODc3OX0.elGUqw-JWgk7HZLAIuCkeNp_cqglklNPgZTXvGbJ64M";

export const supabase = createClient(supabaseUrl, supabaseKey);
