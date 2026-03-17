import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import FCUPage from "./pages/FCUPage";
import NewInqFormPage from "./pages/NewInqFormPage";
import OldInquiryPage from "./pages/OldInquiryPage";
import Navigation from "./components/Navigation";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  return (
    <div>
      <Navigation
        isLoggedIn={isLoggedIn}
        logoSrc={process.env.PUBLIC_URL + "/hfcl%20logo.png"}
        onLogout={() => {
          setIsLoggedIn(false);
          navigate("/login");
        }}
      />
      <Routes>
        {/* <Route path="/" element={<Navigate to="/login" />} /> */}
        <Route path="/" element={<FCUPage />} />

        {/* Login Page */}
        <Route path="/login" element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} />


        {/* Protected Form Page */}
        {/* <Route
        path="/form"
        element={isLoggedIn ? <FormPage /> : <Navigate to="/login" />}
      /> */}
        <Route path="/new-inquiry" element={<NewInqFormPage />} />
        <Route path="/old-inquiry" element={<OldInquiryPage />} />
      </Routes>
      {/* // <h1>Running</h1> */}
    </div>
  );
}

