import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Register from "./components/Register";
import Login from "./components/Login";
import Admindashboard from "./components/Admindashboard";
import Commondashboard from "./components/commondashboard";
import Profile from "./components/Profile";
import Logout from "./components/Logout";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", backgroundColor: "#f2f2f2" }}>
        <Link to="/register" style={{ marginRight: "10px" }}>
          Register
        </Link>
        <Link to="/login">Login</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/logout">Logout</Link>
      </nav>

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          {/* default route */}
          <Route path="*" element={<Login />} />
           <Route path="/admin" element={<Admindashboard />} />
            <Route path="/common" element={<Commondashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/logout" element={<Logout />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;

