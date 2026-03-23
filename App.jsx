import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FloatingBackground from './components/FloatingBackground';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Store from './pages/Store';
import Chat from './pages/Chat';
import Admin from './pages/Admin';

function App() {
  return (
    <BrowserRouter>
      <FloatingBackground />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store" element={<Store />} />
        <Route path="/chat/:sessionId" element={<Chat />} />
        <Route path="/admin" element={<Admin />} />
        {/* Redirect /discord externally handled in Navbar */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
