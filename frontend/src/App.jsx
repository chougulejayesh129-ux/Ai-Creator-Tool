import React  from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import ScriptGenerator from "./pages/tools/ScriptGenerator";
import CaptionGenerator from "./pages/tools/CaptionGenerator";
import ThumbnailEditor from "./pages/tools/ThumbnailEditor";
import Pricing from "./pages/Pricing";
import Features from "./pages/Features";
import Support from "./pages/Support";
import "./styles/global.css";
import Slidebar from "./components/Slidebar";
import Payment from "./components/Payment";
import TermsAndConditions from "./components/TermsAndConditions";
import AboutUs from "./components/AboutUs";



function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/Home" element={<LandingPage />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/features" element={<Features />} />
      <Route path="/Support" element={<Support />} />
      <Route path="/aboutus" element={<AboutUs />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/terms" element={<TermsAndConditions />} />
      <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/auth" />} />
      <Route path="/tools/script-generator" element={user ? <ScriptGenerator /> : <Navigate to="/auth" />} />
      <Route path="/tools/caption-generator" element={user ? <CaptionGenerator /> : <Navigate to="/auth" />} />
      <Route path="/tools/thumbnail-editor" element={user ? <ThumbnailEditor /> : <Navigate to="/auth" />} />
    </Routes>
  );
}

function AppWrapper() {
  return (
    <div className="app">
      <Slidebar />
      <AppRoutes />
    </div>
  );
}


function App() {
  return (
    <AuthProvider>
      <Router>
        <AppWrapper />
      </Router>
    </AuthProvider>
    
  );
}

export default App;
