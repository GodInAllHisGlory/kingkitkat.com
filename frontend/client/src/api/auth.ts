import { apiFetch } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import * as cookie from "cookie";

export const authServices = {
    registerUser: (userData: Object) => {
        return apiFetch(API_ENDPOINTS.auth.register, {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(userData),
        });
    },

    login: (credentials: Object) => {
        return apiFetch(API_ENDPOINTS.auth.login, {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(credentials),
        })
    },

    logout: () => {
        return apiFetch(API_ENDPOINTS.auth.logout, {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            'X-CSRFToken': getCSFRToken(),
        })
    },
}

function getCSFRToken(){
    const csrftoken = cookie.parseCookie(document.cookie).csrftoken;
    if (!csrftoken) {
        throw new Error("CSFR-Token missing.");
        return;
    }
    return csrftoken;
}