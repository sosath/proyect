import React from 'react';

function Saludo({ name }) {
    return (
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h1 style={{ color: '#2c3e50', margin: '0' }}>Hola, {name}! 👋</h1>
            <p style={{ color: '#7f8c8d', marginTop: '5px' }}>Bienvenido a tu panel de administración.</p>
        </div>
    );
}

export default Saludo;