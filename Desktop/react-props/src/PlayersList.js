import React from "react";
import Player from "./Player";
import players from "./players";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const PlayersList = () => {
  const containerStyle = {
    padding: "50px 0",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  };

  const titleStyle = {
    fontSize: "3rem",
    fontWeight: "900",
    marginBottom: "40px",
    color: "#fff",
    textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
    textAlign: "center"
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>FIFA ULTIMATE TEAM</h1>
      <Container>
        <Row className="justify-content-center">
          {players.map((player, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3} className="d-flex justify-content-center">
              <Player {...player} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default PlayersList;
