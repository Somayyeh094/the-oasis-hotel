import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://aboedkqkzgbnbqqcddkf.supabase.co";
const supabaseKey = "sb_publishable_SygkVlOrGQrxNR5POLUf9Q_mIWVzamC";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
