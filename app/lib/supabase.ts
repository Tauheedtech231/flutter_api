import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  "https://fbwdbzbpywbmofujvqob.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZid2RiemJweXdibW9mdWp2cW9iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU1MTQxODEsImV4cCI6MjA4MTA5MDE4MX0.KbJ2GnovcRTzYwJrhqR3ufKm78cvgtQPLf-tqx417aQ"
);
