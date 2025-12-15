import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const UserList = () => {
    const [listOfUser, setListOfUser] = useState([]);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then(response => {
                setListOfUser(response.data);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });
    }, []);

    return (
        <div className="user-list-container">
            <h1 className="list-title">User Directory</h1>
            <div className="user-grid">
                {listOfUser.map(user => (
                    <div key={user.id} className="user-card">
                        <div className="avatar-placeholder">{user.name.charAt(0)}</div>
                        <h3>{user.name}</h3>
                        <p className="username">@{user.username}</p>
                        <p className="email">{user.email}</p>
                        <p className="website">{user.website}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserList;
