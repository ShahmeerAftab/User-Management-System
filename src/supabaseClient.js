import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jjxccmzubtypncdmqikw.supabase.co"; 
const supabaseAnonKey = "sb_publishable_El9iRVTGiGgkYiOEiPsi1A_SZ-zPAjS"; 

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
