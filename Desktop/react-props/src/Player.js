import React from "react";
import Card from "react-bootstrap/Card";

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  const cardStyle = {
    width: "18rem",
    margin: "20px",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23)",
    transition: "transform 0.3s ease-in-out",
    border: "none",
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)"
  };

  const imageStyle = {
    height: "250px",
    objectFit: "cover"
  };

  const bodyStyle = {
    textAlign: "center",
    padding: "1.5rem"
  };

  const titleStyle = {
    fontWeight: "800",
    fontSize: "1.5rem",
    marginBottom: "0.5rem",
    color: "#2c3e50"
  };

  const textStyle = {
    fontSize: "0.95rem",
    color: "#7f8c8d",
    marginBottom: "0.3rem"
  };

  const badgeWrapper = {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px"
  };

  const badgeStyle = {
    background: "#3498db",
    color: "white",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "bold"
  };

  return (
    <Card style={cardStyle} className="player-card">
      <Card.Img variant="top" src={imageUrl} style={imageStyle} />
      <Card.Body style={bodyStyle}>
        <Card.Title style={titleStyle}>{name}</Card.Title>
        <Card.Text style={textStyle}>
          <strong>Team:</strong> {team}
        </Card.Text>
        <Card.Text style={textStyle}>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>
        <Card.Text style={textStyle}>
          <strong>Age:</strong> {age} Years old
        </Card.Text>
        <div style={badgeWrapper}>
          <span style={badgeStyle}>#{jerseyNumber}</span>
        </div>
      </Card.Body>
    </Card>
  );
};

// Default Props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/150"
};

export default Player;
