const API_URL = import.meta.env.VITE_API_URL;
console.log(API_URL);

//Doesn't use apiFetch found in client.ts because the 400 error messages are needed to tell the user how to create their account correctly
export async function apiRegister(body: string) {
    const res = await fetch(`${API_URL}/auth/registration/`, {
        method: "POST",
        credentials: 'include',
        headers: {"Content-Type": "application/json"},
        body: body,
    });

    if(!res.ok) {
        if(res.status == 400){
            return res.json();
        }
        console.log("ERR");
        throw new Error(`${res.status}`);
    }

    return '';
}