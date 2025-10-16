import React from "react";

function Profile({ fullName, bio, imgSrc, profession }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <img
        src={imgSrc}
        alt={fullName}
        style={{
          width: "200px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.3)",
        }}
      />
      <h2>{fullName}</h2>
      <h4>{profession}</h4>
      <p style={{ maxWidth: "400px", margin: "0 auto" }}>{bio}</p>
    </div>
  );
}

export default Profile;
