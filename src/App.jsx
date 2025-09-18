import { Container, Navbar, Nav, Button, Card } from 'react-bootstrap';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Componets/Layout";

import Login from "./Componets/Login";
import Signup from './Componets/Signup';


function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          
          </Route>
        </Routes>
      </Router>
    </>
  );
}
function LoginPopup() {
  return <Login onClose={() => window.history.back()} />;
}

function SignupPopup() {
  return <Signup onClose={() => window.history.back()} />;
}

export default App;
