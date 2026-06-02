import API from '../services/api';
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const  Login = () =>  {
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login form data submitted safely:", formData);

        API.post('/auth/login', formData)
        .then(res => {
            alert('Login Successful! Token received.');
        if (res.data && res.data.token) {
            localStorage.setItem('token', res.data.token);
            navigate('/');
            window.location.reload();
        }
      })
        .catch(err => { alert("Invalid connection or server error");
            console.log(err);
    });
    
    }
    const formcontainerStyle = {
        maxWidth: '400px',
        margin: '60px auto',
        padding: '35px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        fontFamily: 'sans-serif'
    };

    const inputStyle = {
        width: '100%',
        padding: '12px',
        margin: '10px 0 20px 0',
        borderRadius: '6px',
        border: '1px solid #cbd5e1',
        boxSizing: 'border-box',
        fontSize: '15px'
    };

    const buttonStyle = {
        width: '100%',
        padding: '12px',
        backgroundColor: '#38bdf8',
        color: '#0f172a',
        border: 'none',
        borderRadius: '6px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'background-color 0.2s'
    };

    
    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', color: '#0f172a', margin: '0 0 25px 0', fontSize: '24px' }}>
                Account Login
            </h2>
            <form onSubmit={handleSubmit}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#475569' }}>Email Address</label>
                <input
                type="email"
                name="email"
                placeholder="enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                style={inputStyle}
                />

                <label style={{ fontSize: '14px', fontWeight: '600', color: '#475569' }}>Password</label>
                <input
                type="password"
                name="password"
                placeholder="enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                style={inputStyle}
                />

                <button type="submit" style={buttonStyle}>
                    Secure Sign In
                    
                </button>
            </form>
        </div>
    );
}
export default  Login;



