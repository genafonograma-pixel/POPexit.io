const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL + '/rest/v1/sites?select=*';

fetch(url, {
    method: 'GET',
    headers: {
        'apikey': key,
        'Authorization': 'Bearer ' + key
    }
}).then(res => res.json()).then(sites => {
    if (!sites.length) return console.log('No sites');

    const payload = {
        site_id: sites[0].id,
        name: "Test Campaign",
        style: "Modal",
        headline: "Headline",
        message: "Message",
        button_color: "#000000",
        button_text: "Submit",
        collect_type: "email",
        trigger_type: "exit_intent",
        trigger_value: 0,
        device_targeting: "all",
        frequency: "always",
        is_active: true
    };

    return fetch(process.env.NEXT_PUBLIC_SUPABASE_URL + '/rest/v1/campaigns', {
        method: 'POST',
        headers: {
            'apikey': key,
            'Authorization': 'Bearer ' + key,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
        },
        body: JSON.stringify(payload)
    }).then(r => r.json()).then(console.log)
}).catch(console.error);
