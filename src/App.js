import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import FCUPage from "./pages/FCUPage";
import NewInqFormPage from "./pages/NewInqFormPage";
import OldInquiryPage from "./pages/OldInquiryPage";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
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
    // <h1>Running</h1>
  );
}

