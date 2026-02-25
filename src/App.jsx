import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import CreateEditArticle from './pages/CreateEditArticle';
import Dashboard from './pages/Dashboard';
import SingleArticle from './pages/SingleArticle';

// --- Remaining Placeholder Component ---

function App() {
  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh' }}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/new" element={<CreateEditArticle />} />
          <Route path="/edit/:id" element={<CreateEditArticle />} />
          <Route path="/article/:id" element={<SingleArticle />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;