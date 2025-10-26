import React, { useState } from "react";

export default function UserProfile({ user, setUser }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name || "");

  const save = () => {
    setUser(u => ({ ...u, name }));
    localStorage.setItem("user", JSON.stringify({ ...user, name }));
    setEditing(false);
  };

  return (
    <div style={{ marginBottom: 24 }}>
      <img 
        src={user.avatar || "https://i.pravatar.cc/80"}
        alt="avatar"
        style={{ width:48, height:48, borderRadius:"50%" }}
      />
      {!editing ? (
        <div>
          <b style={{ fontSize:"1.2em" }}>{user.name || "Your Name"}</b>
          <button style={{marginLeft:8}} onClick={()=>setEditing(true)}>Edit</button>
        </div>
      ) : (
        <div>
          <input value={name} onChange={e=>setName(e.target.value)}/>
          <button onClick={save}>Save</button>
        </div>
      )}
    </div>
  );
}
