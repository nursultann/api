import { useEffect } from "react";

const Profile = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const isLoggedIn = localStorage.getItem('user') !== null;

    useEffect(() => {
        if (!isLoggedIn) {
            window.location.href = '/login';
        }
    }, [isLoggedIn]);

    const LogOut = () => {
        localStorage.removeItem('user');
        window.location.href = '/login';
    }
    return(
        <div>
            <h1>Profile</h1>
            {isLoggedIn ? 
            <div>
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <button onClick={LogOut}>Logout</button>
            </div>
            :
            <p>Not logged in</p>
            }
        </div>
    )
}

export default Profile