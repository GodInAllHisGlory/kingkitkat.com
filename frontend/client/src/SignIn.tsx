import { useState } from "react";
import { authServices } from "./api/auth";
import { redirect } from "react-router";
import './SignIn.css';

function SignIn(){
    const [username, updateUsername] = useState('');
    const [password, updatePassword] = useState('');

    const sendCredentials = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        authServices.login({
            username: username,
            password: password
        }).then(() => redirect('/'));
    }

    return(
    <div>
        <form onSubmit={sendCredentials}>
            <div>
                <label>Username: </label>
                <input name="username" type="text" value={username} onChange={(e) => updateUsername(e.target.value)} ></input>
            </div>
            <div>
                <label>Password: </label>
                <input name="password1" type="password" value={password} onChange={(e) => updatePassword(e.target.value)}></input>
            </div>
            <button type="submit">Login</button>
        </form>
    </div>
)
}

export default SignIn;