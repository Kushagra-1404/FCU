import React from "react";
import { useNavigate } from "react-router-dom";
import "./FCUPage.css";

const FCUPage = () => {
  const navigate = useNavigate();

  return (
    <div className="fcu-container">
      <h1 className="fcu-title">FCU</h1>
      <div className="fcu-options">
        <button className="fcu-button" onClick={() => navigate("/new-inquiry")}>
          New Inquiry
        </button>
        <button className="fcu-button" onClick={() => navigate("/old-inquiry")}>
          Old Inquiry
        </button>
      </div>
    </div>
  );
};

export default FCUPage;
