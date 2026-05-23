import React, { useEffect, useState } from "react";
import axios from "axios";
const defaultImage = "https://via.placeholder.com/100";
const UserList = () => {
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");

  
  useEffect(() => {
    axios
      .get("https://randomuser.me/api/?results=10")
      .then((res) => {
        setUsers(res.data.results);
      })
      .catch((err) => console.log(err));
  }, []);

 
  const addUser = () => {
    if (!name || !email) return;

    const newUser = {
      name: {
        first: name,
        last: "",
      },
      email: email,
      phone: phone || "N/A",
      location: {
        country: location || "Custom",
      },
      picture: {
        large: image || "https://via.placeholder.com/100",
      },
    };

    setUsers([newUser, ...users]);

    setName("");
    setEmail("");
    setPhone("");
    setLocation("");
    setImage("");
  };

  return (
    <div className="container">

      {/* FORM */}
      <div className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button onClick={addUser}>Add User</button>
      </div>

      <h1 className="title">Users List</h1>

      {}
      <div className="cards">
        {users.map((user, index) => (
          <div className="card" key={index}>

            <img
              src={user.picture?.large}
              alt="user"
              className="user-img"
            />

            {}
            <h2>
              {user.name?.first} {user.name?.last}
            </h2>

            <p>📧 {user.email}</p>
            <p>📱 {user.phone}</p>
            <p>🌍 {user.location?.country}</p>

            <div className="cv">
              <h3>CV</h3>
              <p>💼 Profession: Web Developer</p>
              <p>⭐ Experience: 3 Years</p>
              <p>🔥 Skills: React, CSS, JavaScript</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default UserList;