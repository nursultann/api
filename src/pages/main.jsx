import axios from "axios";
import { useEffect, useState } from "react";

const Main = () => {
    const [notes, setNotes] = useState([]);
    const [balance, setBalance] = useState('');
    const [name, setName] = useState('');
    const addNote = async () => {
        const response = await axios({
            method: 'post',
            url: 'https://67077010a0e04071d22a495c.mockapi.io/notes',
            data: {
                balance: balance,
                name: name
            }
        });
        if (response.status == 201 || response.status == 200) {
            setNotes([...notes, response.data]);
            alert('Note added successfully');
        }
    }
    const getNotes = async () => {
        const response = await axios({
            method: 'get',
            url: 'https://67077010a0e04071d22a495c.mockapi.io/notes'
        });
        console.log(response.data);
        if (response.status == 200) {
            setNotes(response.data);
        }
    }
    const deleteNote = async (id) => {
        const response = await axios({
            method: 'delete',
            url: `https://67077010a0e04071d22a495c.mockapi.io/notes/${id}`
        });
        if (response.status == 200) {
            getNotes();
            alert('Note deleted successfully');
        }
    }
    useEffect(() => {
        getNotes();
    }, [])
    return (
        <div>
            <h1>Notes</h1>
            <input type="text" onChange={(e)=>setName(e.target.value)} placeholder="name"  />
            <input type="text" onChange={(e)=>setBalance(e.target.value)} placeholder="balance" />
            <button onClick={addNote}>Add Note</button>
            <div>
                {notes.length !== 0 &&
                    <>                
                    {notes.map((note) => (
                        <div key={note.id}>
                            <h1>{note.name}</h1>
                            <img src={note.avatar} alt="" width={100} />
                            <p>{note.balance}</p>
                            <button onClick={() => deleteNote(note.id)}>Delete</button>
                            <button><a href={`/edit/${note.id}`}>Edit</a></button>
                        </div>
                    ))}
                    </>
                }

            </div>
        </div>
    )
}

export default Main
