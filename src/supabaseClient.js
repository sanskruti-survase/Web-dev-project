import { createClient } from "@supabase/supabase-js";

// ⚠️ Replace with your project details from Supabase → Settings → API
const supabaseUrl = "https://zcnkrwmstvrwczdrzceo.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpjbmtyd21zdHZyd2N6ZHJ6Y2VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU4NjgzMDQsImV4cCI6MjA3MTQ0NDMwNH0.N-Nx6OcDghL-0X3nfC76jHeyKAVjPQW8an9EduYw72I";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
