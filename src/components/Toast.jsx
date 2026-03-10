
import React, { useEffect } from "react";

const Toast = ({ message, type = "success", duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const toastStyles = {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "12px 20px",
    backgroundColor: type === "success" ? "#4BB543" : "#FF3333",
    color: "#fff",
    borderRadius: "6px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    zIndex: 9999,
    fontWeight: "500",
    minWidth: "200px",
    textAlign: "center",
  };

  return <div style={toastStyles}>{message}</div>;
};

export default Toast;