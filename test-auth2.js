const url = process.env.NEXT_PUBLIC_SUPABASE_URL + '/auth/v1/signup';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

fetch(url, {
    method: 'POST',
    headers: {
        'apikey': key,
        'Authorization': 'Bearer ' + key,
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        email: 'qatest3@example.com',
        password: 'password123',
        data: { name: 'QA Tester' }
    })
}).then(res => res.json()).then(console.log).catch(console.error);
