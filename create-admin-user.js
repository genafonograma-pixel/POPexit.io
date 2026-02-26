const url = process.env.NEXT_PUBLIC_SUPABASE_URL + '/auth/v1/admin/users';
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

fetch(url, {
    method: 'POST',
    headers: {
        'apikey': key,
        'Authorization': 'Bearer ' + key,
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        email: 'testuser@popexit.io',
        password: 'password123',
        email_confirm: true,
        user_metadata: { name: 'Test User' }
    })
}).then(res => res.json()).then(console.log).catch(console.error);
