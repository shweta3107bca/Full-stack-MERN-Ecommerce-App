import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, ShieldCheck } from 'lucide-react';

export default function Navbar() {
    const navStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'centre',
        padding: '15px 40px',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        fontFamily: 'sans-serif'
    };

    const linkStyle = {
        color: '#f8fafc',
        textDecoration: 'none',
        cursor: 'pointer',
        fontWeight: '500'
    };

    return (
        <nav style={navStyle}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <ShieldCheck color="#38bdf8" size={28} />
              <h2 style={{ margin: 0, fontSize: '22px', color: 'white' }}>
                Secure<span style={{ color: '#38bdf8' }}>Cart</span>
                </h2> 
             </Link>

             <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                <Link to="/" style={linkStyle}>Home</Link>
                <Link to="/login" style={linkStyle}>Login</Link>
                <Link to="/register" style={linkStyle}>Register</Link>
             </div>

             <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
                <div style={{ position: 'relative', cursor: 'pointer' }}>
                    <ShoppingCart size={22} />
                    <span style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-10px',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        borderRadius: '50%',
                        padding: '2px 6px',
                        fontSize: '10px',
                        fontWeight: 'bold'
                    }}>0</span>
                </div>
                <User size={22} style={{ cursor: 'pointer' }} />
             </div>
        </nav>
    );
}

