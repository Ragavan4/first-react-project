import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Registration from "./Components/Registration";
import Home from "./Components/Home";
import UserList from "./Components/UserList";
import AppLayout from "./Components/AppLayout";

import FeedbackList from "./Components/FeedbackList";
import "./App.css";

export default function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/home" element={<Home />} />
          <Route path="/userlist" element={<UserList />} />
          <Route path="/feedbacklist" element={<FeedbackList />} /> 
        </Routes>
      </AppLayout>
    </Router>
  );
}
