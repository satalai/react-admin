// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://npkmkwengvdndstpdhqu.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5wa21rd2VuZ3ZkbmRzdHBkaHF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY0MzksImV4cCI6MjA3MDQ4MjQzOX0.HWKU3XiMZX2jF9J58NpKgqcP80P_GghTCXvW40T2Ul8'
export const supabase = createClient(supabaseUrl, supabaseKey)
