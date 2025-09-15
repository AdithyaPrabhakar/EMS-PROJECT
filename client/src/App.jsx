import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './signup.jsx';
import Login from './Login.jsx';
import Dashboard from './components/dashboard.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
