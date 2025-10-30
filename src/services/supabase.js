import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL= "https://vfgfvkdycqfeexfybmhl.supabase.co";
const SUPABASE_KEY= "sb_publishable_RWWpc94JGqeXSEgDWdnpZQ_tC4YmzoF";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
export default supabase;