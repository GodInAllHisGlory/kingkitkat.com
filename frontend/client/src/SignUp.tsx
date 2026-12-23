import { useState } from "react";
import "./SignUp.css";

function SignUp() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password1, setPassword1] = useState('');
    const [password2, setPassword2] = useState('');
    const [signUpError, setSignUpError] = useState('');

    const sendSignUp = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    
    const response = await fetch("http://localhost:8000/auth/registration/", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            username: username,
            email: email,
            password1: password1,
            password2: password2
        })
    });

    if(!response.ok){
        const errors: Record<string, string[]> = await response.json();
        setSignUpError(Object.values(errors).flat().join(" ")); //Extracts error messages and combines them
        return;
    }
    
    console.log("Signup response:", response.status, await response.text());
    

  };

    return(
        <div>
            <h3 id='error'>{signUpError}</h3>
            <form onSubmit={sendSignUp}>
                <div>
                    <label>Username: </label>
                    <input name="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} ></input>
                </div>
                <div>
                    <label>Email: </label>
                    <input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}></input>
                </div>
                <div>
                    <label>Password: </label>
                    <input name="password1" type="password" value={password1} onChange={(e) => setPassword1(e.target.value)}></input>
                </div>
                <div>
                    <label>Confirm Password: </label>
                    <input name="password2" type="password" value={password2} onChange={(e) => setPassword2(e.target.value)}></input>
                </div>
                <button type="submit">Sign Up</button>
            </form>
        </div>
    )
}

export default SignUp;