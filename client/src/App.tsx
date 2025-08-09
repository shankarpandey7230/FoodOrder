import Login from "./auth/Login";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import MainLayout from "./Layout/MainLayout";
import SignUp from "./auth/SignUp";

import ForgotPassword from "./auth/ForgotPassword";

import ResetPassword from "./auth/ResetPassword";
import VerifyEmail from "./auth/VerifyEmail";

import MainLayout from "./layout/MainLayout";
import HeroSection from "./components/HeroSection";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HeroSection />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />}></Route>
        <Route path="/verify-email" element={<VerifyEmail />} />
      </Routes>
    </Router>
  );
}

export default App;
