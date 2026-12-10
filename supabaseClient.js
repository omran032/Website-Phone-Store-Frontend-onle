/* =========================================================
   المهمة: تهيئة الاتصال بـ Supabase لاستخدامه في الموقع ولوحة الإدارة.
   ========================================================= */

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// ضع رابط المشروع هنا (Project URL)
const SUPABASE_URL = "https://hkfcwjmmdxkdaglmquty.supabase.co";

// ضع المفتاح العام هنا (anon public Key)
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhrZmN3am1tZHhrZGFnbG1xdXR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MzUwNjgsImV4cCI6MjExMTIxMTA2OH0.Pei2-ajcyIwsLjiZm5Q2zhf4UkGSfN82C_GhVeJW0K4";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
