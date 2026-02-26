require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkEvents() {
    const { data, error } = await supabase.from('analytics_events').select('*').limit(20);
    console.log('Events:', JSON.stringify(data, null, 2));
    console.log('Error:', error);
}

checkEvents();
