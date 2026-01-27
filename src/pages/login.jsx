import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const isLoggedIn = () => localStorage.getItem('user') !== null;
    const navigate = useNavigate();
    const SignIn = async () => {
        const response = await axios({
            method: 'get',
            url: 'https://67077010a0e04071d22a495c.mockapi.io/users',
        })
        console.log(response.data);
        if (response.status == 200) {
            const user = response.data.find(user => user.email == login && user.password == password);
            if (user) {
                alert('User logged in successfully');
                localStorage.setItem('user', JSON.stringify(user));
                navigate('/profile');
            } else {
                alert('User not found');
            }
        }
    }
    useEffect(() => {
        if (isLoggedIn()) {
            window.location.href = '/profile';
        }
    }, [isLoggedIn]);
    return (
        <div>
            Login

            <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                Launch demo modal
            </button>

            <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <input type="email" placeholder="Email" onChange={(e) => setLogin(e.target.value)} />
                            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" data-bs-dismiss="modal" onClick={SignIn}>Save changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login