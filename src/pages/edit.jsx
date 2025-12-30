import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Edit = () => {
    const params = useParams();
    const id = params.id;
    const [name,setName] = useState('');
    const [balance,setBalance] = useState('');
    const [detail,setDetail] = useState('');
    
    const getNotes = async () => {
        const response = await axios({
            method: 'get',
            url: `https://67077010a0e04071d22a495c.mockapi.io/notes/${id}`
        });
        console.log(response.data);
        if (response.status == 200) {
            setDetail(response.data);
            setName(response.data.name);
            setBalance(response.data.balance);
        }
    }
    const EditDetail = async () => {
       const response = await axios({
           method: 'put',
           url: `https://67077010a0e04071d22a495c.mockapi.io/notes/${id}`,
           data: {
               name: name,
               balance: balance,
           }
       });
       if (response.status == 200) {
           getNotes();
       } 
    }

    useEffect(() => {
        getNotes();
    },[])
    return (
        <div>
            <h1>Edit</h1>
            <input defaultValue={detail.name} type="text" onChange={(e)=>setName(e.target.value)} />
            <input defaultValue={detail.balance} type="text" onChange={(e)=>setBalance(e.target.value)} />
            <button onClick={EditDetail}>Edit</button>
        </div>
    );
}

export default Edit