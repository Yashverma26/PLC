import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Papers from "./pages/Papers";
import Login from "./pages/Login";
import "bootstrap/dist/css/bootstrap.min.css";
import Signup from "./pages/SignUp";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { AuthProvider } from "./AuthContext.jsx";
import UploadDocumentPage from "./pages/UploadDocumentPage.jsx";
import ViewDocumentsPage from "./pages/ViewDocumentsPage.jsx";
const App = () => {
  return (
   <AuthProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {/* <Route path="/papers" element={<Papers />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/submit" element={<UploadDocumentPage />} />
         <Route path="/View" element={<ViewDocumentsPage />} />
         <Route
          path="/papers"
          element={
            <ProtectedRoute>
              <Papers />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
    </AuthProvider>
  );
};

export default App;