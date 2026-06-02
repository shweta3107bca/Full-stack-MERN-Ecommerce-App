import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
    return (
        <Router>
            <div style={{
                margin: 0,
                padding: 0,
                backgroundColor: '#f8fafc',
                minHeight: '100vh',
                fontFamily: 'sans-serif'

             }}>
                <Navbar />
                <main style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/dashboard" element={<Home />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}


