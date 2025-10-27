import React, { useEffect, useState } from 'react';
import api from '../api';

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localUser = localStorage.getItem('user');
    if (localUser) {
      // ✅ Load user from localStorage first
      setUser(JSON.parse(localUser));
    }

    // ✅ Then fetch fresh profile from API
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile");
        setUser(res.data.user);
        console.log("Profile loaded:", res.data);
      } catch (error) {
        console.error("Error fetching profile:", error.message);
      }
    };

    fetchProfile();
  }, []);

  if (!user) return <p>Loading profile...</p>;

  return (
    <div>
      <h2>Profile Details</h2>
      <p>ID: {user._id || user.id}</p>
      <p>Username: {user.username}</p>
      <p>Role: {user.usertype || user.role}</p>
    </div>
  );
}

export default Profile;
