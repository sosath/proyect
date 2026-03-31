import axios from 'axios';
import { useEffect, useState } from 'react';
import Saludo from './Saludo';

function App() {
  const [users, setUsers] = useState([]);
  // Imput de datos del formulario
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');

  // 1. Extracción de datos de MongoDB
  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/users');
      setUsers(res.data);
    } catch (err) {
      console.error("Error al extraer usuarios:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Registro de datos
  const createNewUser = async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    if (!nameInput || !emailInput) {
      alert("Por favor, completa ambos campos");
      return;
    }

    try {
      await axios.post('http://localhost:3000/api/users', {
        name: nameInput,
        email: emailInput
      });
      alert(`✅ Usuario ${nameInput} registrado con éxito`);

      // Limpiar el formulario y update
      setNameInput('');
      setEmailInput('');
      fetchUsers();
    } catch (err) {
      console.error("Error al crear el usuario:", err);
    }
  };

  // Diseños
  const styles = {
    container: { fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', maxWidth: '500px', margin: '40px auto', padding: '30px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px' },
    input: { padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', transition: 'border-color 0.3s', outline: 'none' },
    button: { backgroundColor: '#2ecc71', color: '#fff', border: 'none', padding: '15px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', transition: '0.3s' },
    listTitle: { color: '#34495e', borderBottom: '2px solid #ecf0f1', paddingBottom: '10px' },
    list: { listStyleType: 'none', padding: 0 },
    listItem: { padding: '15px 10px', borderBottom: '1px solid #f7f9f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    emailText: { color: '#7f8c8d', fontSize: '13px' }
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '20px' }}>
      <div style={styles.container}>

        <Saludo name="Thomas" />

        {/* Formulario de Registro de datos */}
        <form onSubmit={createNewUser} style={styles.form}>
          <input
            type="text"
            placeholder="Escribe tu nombre completo"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            style={styles.input}
          />
          <input
            type="email"
            placeholder="Escribe tu correo (sosath@test.com)"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Confirmar y Agregar a MongoDB
          </button>
        </form>

        <h3 style={styles.listTitle}>Usuarios en la base de datos:</h3>

        {users.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#7f8c8d' }}>Cargando datos reales...</p>
        ) : (
          <ul style={styles.list}>
            {users.map((u, index) => (
              <li key={index} style={styles.listItem}>
                <strong>{u.name}</strong>
                <span style={styles.emailText}>{u.email}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;