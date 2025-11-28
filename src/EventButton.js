import React from "react";

const EventButton = React.memo(({ label, onBook }) => {
  console.log(`%cChild Rendered: ${label}`, "color: green");

  return (
    <button
      onClick={() => onBook(label)}
      style={styles.button}
    >
      Book {label}
    </button>
  );
});

const styles = {
  button: {
    padding: "12px 20px",
    background: "#6200ea",
    color: "white",
    fontSize: "16px",
    border: "none",
    borderRadius: "10px",
    margin: "10px",
    cursor: "pointer",
    width: "80%",
    transition: "0.3s",
  },
};

export default EventButton;
