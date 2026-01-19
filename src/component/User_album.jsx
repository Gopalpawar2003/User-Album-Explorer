import React, { useEffect, useState } from 'react'
import axios from 'axios'


const User_album = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectUserId, setSelectUserId] = useState('');
    const [albums, setAlbums] = useState([]);
    const [loading, setLoding] = useState(false);

    useEffect(() => {
        //fetching user here 
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((response) => { setUsers(response.data); })
            .catch((error) => { console.error(error); });
    }, []);

    useEffect(() => {
        const fetchuserAlbums = async () => {
            try {
                if (!selectUserId); return;
                setLoding(true);
                const response = await axios.get(`https://jsonplaceholder.typicode.com/albums?userId=${selectUserId}`);
                setAlbums(response.data);

            } catch (error) {
                console.error(error);
            }
            finally {
                setLoding(false);
            }
        }
        fetchuserAlbums();
    }, [selectUserId, users]);

    const handleChange = (e) => {
        if (e.target.value.length > 0) {
            setSelectUserId(e.target.value)
        }
        else {
            e.target.value = "";
            setSelectUserId(null);
            setAlbums([]);
            setSelectUserId('');
        }
    }


return (
    <div>
        <h2>User_album</h2>
        <select value={selectUserId}
            onChange={handleChange}>
            <option value="">chose user</option>
            {users.map(users => (<option key={users.id} value={users.id}>{users.name}</option>))}
        </select>
        {
            selectedUser && (
                <div><h3>{selectedUser.name}</h3>
                    <h3>{selectedUser.username}</h3>
                </div>
            )
        }
        {loading ? <p>Loading albums....</p> : (
            <div >
                {
                    albums.map((albums) => {
                        return (
                            <div className='card' key={albums.id}>
                                <h3>{albums.title}</h3>
                                <h4>{albums.body}</h4>
                            </div>
                        )
                    })
                }
            </div>
        )
        }

    </div>
)
}


export default User_album;