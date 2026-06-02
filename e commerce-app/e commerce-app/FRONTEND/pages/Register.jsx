import React, { useState } from 'react';
import API from '../services/api';
import axios from 'axios';
export default function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'customer' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
      
    };

    const handleSubmit = (e) => {
        if (e && e.preventDefault) {
        e.preventDefault();
        }

        
        console.log("Form submitted safely:", formData);

        
        
        axios.post('http://localhost:5000/api/v1/auth/register', formData)
        .then(res => {
            alert('Data saved in MongoDB successfully!');
            window.location.href = '/login';
            console.log(res.data);
        })
        .catch(err => {
            alert('Database connection or Route error!');
             console.log(err);
        });

        
    };


    const formContainerStyle = {
        maxWidth: '400px',
        margin: '40px auto',
        padding: '35px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        fontFamily: 'sans-serif'
    };

    const inputStyle = {
        width: '100%',
        padding: '12px',
        margin: '8px 0 18px 0',
        borderRadius: '6px',
        border: '1px solid #cbd5e1',
        boxSizing: 'border-box',
        fontSize: '15px'
    };

    const buttonStyle = {
        width: '100%',
        padding: '12px',
        backgroundColor: '#0f172a',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        marginTop: '10px'
    };

    return (
        <div style={formContainerStyle}>
            <h2 style={{ textAlign: 'center', color: '#0f172a', margin: '0 0 25px 0', fontSize: '24px' }}>
                Create Account 
            </h2>
            <form onSubmit={handleSubmit}>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#475569' }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                  />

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
                      placeholder="create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      style={inputStyle}
                      />

                      <label style={{ fontSize: '14px', fontWeight: '600', color: '#475569' }}>Account Type (Role)</label>
                      <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        style={{ ...inputStyle, backgroundColor: 'white' }}
                        >
                            <option value="customer">Customer</option>
                            <option value="admin">Admin</option>

                        </select>

                        <button type="button" onClick={handleSubmit} style={buttonStyle}>
                            Secure Sign Up 
                        </button>
            </form>
        </div>
    );
}

