import { apiFetch } from "./client";
import * as cookie from "cookie";
const API_URL = import.meta.env.VITE_API_URL;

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
        return res.status;
    }

    return '';
}

export async function apiLogout() {
    const csrftoken = cookie.parseCookie(document.cookie).csrftoken;
    if (!csrftoken) {
        throw new Error("You must be signed in ");
        return;
    }

    console.log(apiFetch('/auth/logout',{
        method: "POST",
        headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrftoken,
        }
    }));
}

export async function apiLogin(body: string) {
    apiFetch("/auth/login", {    
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: body
    })
}