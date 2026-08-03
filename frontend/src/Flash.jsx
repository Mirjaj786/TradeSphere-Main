import React, { useEffect, useState } from "react";

export default function Flash({ success = "", error = "", duration = 4000 }) {
  const [flashContent, setFlashContent] = useState({ success: "", error: "" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let currentSuccess = success;
    let currentError = error;

    if (!currentSuccess && !currentError) {
      const storedSuccess = localStorage.getItem("flash_success");
      const storedError = localStorage.getItem("flash_error");

      if (storedSuccess) {
        currentSuccess = storedSuccess;
        localStorage.removeItem("flash_success");
      }
      if (storedError) {
        currentError = storedError;
        localStorage.removeItem("flash_error");
      }
    }

    if (currentSuccess || currentError) {
      setFlashContent({ success: currentSuccess, error: currentError });
      setVisible(true);
      const timerId = setTimeout(() => setVisible(false), duration);
      return () => clearTimeout(timerId);
    } else {
      setVisible(false);
    }
  }, [success, error, duration]);

  if (!visible || (!flashContent.success && !flashContent.error)) return null;

  const isSuccess = Boolean(flashContent.success);
  const message = isSuccess ? flashContent.success : flashContent.error;

  return (
    <div role="status" aria-live="polite" className="flash-container">
      <div className={`flash-message ${isSuccess ? "flash-success" : "flash-error"}`}>
        <span>{message}</span>
        <button aria-label="Close" onClick={() => setVisible(false)} className="flash-close">
          ×
        </button>
      </div>
    </div>
  );
}


