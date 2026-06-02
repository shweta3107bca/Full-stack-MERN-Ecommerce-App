import React, { useState, useEffect } from 'react';
import API from '../services/api';
export default function Home() {
    const containerStyle = {
        padding: '30px',
        backgroundColor: 'white',
        borderRadius: '12px',
        borderShadow: '0 4px 12px rgba(0,0,0,0.05)',
        borderLeft: '6px solid #38bdf8',
        fontFamily: 'sans-serif'
    };

    const [products, setProducts] = useState([]);

    useEffect(() => {
        API.get('/products')
          .then(res => {
            const dataReceived = res.data.products || res.data;
            setProducts(dataReceived);
          })
          .catch(err => {
            console.error("Error fetching products:", err);
          });
    }, []);

    return (
        <div style={containerStyle}>
            <h1 style={{ color: '#0f172a', marginTop: 0, fontSize: '28px' }}>
                Enterprise Product Dashboard 
            </h1>
            <p style={{ color: '#64748b', fontSize: '16px', lineHeight: '1.6', margin: '10px 0 0 0' }}>
                Welcome to your secure commercial portal. This view is initialized for live database
                integration and secure product stream rendering.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px', marginTop: '30px' }}>
                {Array.isArray(products) && products.map(product => (
                    <div key={product._id} style={{ border: '1px solid #e2e8f0', padding: '15px', borderRadius: '8px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <img src={product.image || 'http://placeholder.com'} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }} />
                        <h3 style={{ margin: '10px 0 5px 0', fontSize: '18px', color: '#1e293b' }}>{product.name}</h3>
                        <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 10px 0' }}>{product.description}</p>
                        <div style={{ fontWeight: 'bold', color: '#0f172a' }}>Rs{product.price}</div>
                    </div> 
                ))}
            </div>


        </div>
    );
}
