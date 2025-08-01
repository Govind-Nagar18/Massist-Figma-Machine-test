import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Profile() {
  const token = localStorage.getItem('token');
  const [user, setUser] = useState({});

  const getData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/register/profile', {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      setUser(res.data); // ✅ Update state
    } catch (err) {
      console.error('Failed to fetch profile:', err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 shadow-md bg-white rounded">
      <h1 className="text-2xl font-bold mb-4">Your Profile</h1>
      <div className="space-y-2">
        <h2><strong>Name:</strong> {user.name}</h2>
        <h2><strong>Email:</strong> {user.email}</h2>
        <div>
          <strong>Photo:</strong><br />
          {user.photo ? (
            <img
              src={user.photo}
              alt="Profile"
              className="w-32 h-32 object-cover rounded-full mt-2"
            />
          ) : (
            <p>No photo uploaded</p>
          )}
        </div>
      </div>
    </div>
  );
}
