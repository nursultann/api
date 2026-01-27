import axios from "axios";
import { useEffect, useState } from "react";

const Register = () => {
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [phone,setPhone] = useState('');
    const isLoggedIn = () => localStorage.getItem('user') !== null;
    const register = async () => {
        const response = await axios({
            method: 'post',
            url: 'https://67077010a0e04071d22a495c.mockapi.io/users',
            data: {
                name: name,
                email: email,
                password: password,
                phone: phone
            }
        });
        console.log(response.data);
        if (response.status == 201) {
            alert('User registered successfully');
            window.location.href = '/login';
        } else {
            alert('User not registered');
        }
    } 
      useEffect(() => {
            if (isLoggedIn()) {
                window.location.href = '/profile';
            }
        }, [isLoggedIn]);

    return (
        <div>
            <h1>Register</h1>
            <input type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)} /> <br />
            <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} /> <br />
            <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} /> <br />
            <input type="text" placeholder="Phone" onChange={(e)=>setPhone(e.target.value)} /> <br />
            <button onClick={register}>Register</button>
        </div>
    )
}
export default Register