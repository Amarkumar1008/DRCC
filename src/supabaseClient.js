import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://bggafczwhgpeogkifruz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnZ2FmY3p3aGdwZW9na2lmcnV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNDI3NzksImV4cCI6MjA3MTYxODc3OX0.elGUqw-JWgk7HZLAIuCkeNp_cqglklNPgZTXvGbJ64M";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
