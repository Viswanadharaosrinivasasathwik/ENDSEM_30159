import React, { useCallback } from "react";
import EventButton from "./EventButton";

const App = () => {
  // Memoized handler
  const handleBookEvent = useCallback((eventName) => {
    console.log(`Booking event: ${eventName}`);
  }, []);

  console.log("%cParent Rendered!", "color: blue; font-size: 16px");

  const events = ["Music Show", "Tech Talk", "Workshop", "Food Festival"];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🎟️ Event Booking Portal</h1>

      <div style={styles.card}>
        <h2 style={styles.subHeading}>Available Events</h2>

        {events.map((event, index) => (
          <EventButton key={index} label={event} onBook={handleBookEvent} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Poppins, sans-serif",
    background: "#f2f2f2",
    height: "100vh",
    paddingTop: "20px",
  },
  heading: {
    color: "#4a148c",
    fontSize: "32px",
    fontWeight: "bold",
  },
  subHeading: {
    color: "#004d40",
    fontSize: "22px",
    marginBottom: "20px",
  },
  card: {
    width: "400px",
    margin: "auto",
    padding: "20px",
    borderRadius: "15px",
    background: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  }
};

export default App;
