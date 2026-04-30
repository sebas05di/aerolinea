const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY; // OR SUPABASE_SERVICE_ROLE_KEY for backend admin tasks

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase credentials are required in .env file');
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
