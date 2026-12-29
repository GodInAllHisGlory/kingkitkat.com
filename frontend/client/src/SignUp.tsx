import { useState } from "react";
import { APIError } from "./api/APIError";
import { authServices } from './api/auth';
import "./SignUp.css";

type SignupErrors = {
    username?: string;
    email?: string;
    password1?: string;
    password2?: string;
};

function SignUp() {
    const [username, updateUsername] = useState('');
    const [email, updateEmail] = useState('');
    const [password1, updatePassword1] = useState('');
    const [password2, updatePassword2] = useState('');

    const [usernameError, setUsernameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [password1Error, setPassword1Error] = useState('');
    const [password2Error, setPassword2Error] = useState('');

    const sendSignUp = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault(); 

    let login: boolean = await authServices.registerUser({
            username: username,
            email: email,
            password1: password1,
            password2: password2
        }).then(res => res.ok).catch(err => {
            if(err instanceof APIError && err.status == 400){
                const errors = err.data as SignupErrors;

                setUsernameError(errors.username ?? '');
                setEmailError(errors.email ?? '');
                setPassword1Error(errors.password1 ?? '');
                setPassword2Error(errors.password2 ?? '');
            }
            return false;
        });

        if (login){
            authServices.login({
                username: username,
                email: email,
                password: password1
            });
        }
  };

    return(
        <div>
            <form onSubmit={sendSignUp}>
                <div>
                    <label>Username: </label>
                    <input name="username" type="text" value={username} onChange={(e) => updateUsername(e.target.value)} ></input>
                    <label className='error'>{usernameError}</label>
                </div>
                <div>
                    <label>Email: </label>
                    <input name="email" type="email" value={email} onChange={(e) => updateEmail(e.target.value)}></input>
                    <label className='error'>{emailError}</label>
                </div>
                <div>
                    <label>Password: </label>
                    <input name="password1" type="password" value={password1} onChange={(e) => updatePassword1(e.target.value)}></input>
                    <label className='error'>{password1Error}</label>
                </div>
                <div>
                    <label>Confirm Password: </label>
                    <input name="password2" type="password" value={password2} onChange={(e) => updatePassword2(e.target.value)}></input>
                    <label className='error'>{password2Error}</label>
                </div>
                <button type="submit">Sign Up</button>
            </form>
        </div>
    )
}

export default SignUp;