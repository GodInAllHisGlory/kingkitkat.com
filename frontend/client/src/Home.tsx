import { Link } from 'react-router';
import './Home.css';

function Home(){
    // apiFetch('/auth/user', {method: 'GET'}).then(res => console.log(res.ok));

    return(
        <div>
            <h1>Welcome to Kingkitkat.com</h1>
            <h3>Make an account at the sign in page</h3>
            <Link to='/sign-in'>Sign In Here</Link>
            <Link to='/sign-up'>Sign up Here</Link>
        </div>
    )
}

export default Home;