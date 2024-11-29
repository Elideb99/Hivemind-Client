
import React, { useContext, useState } from 'react';
import './AddIdea.css';
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import axios from "axios";
import ReactQuill from 'react-quill'; // Importa React Quill
import 'react-quill/dist/quill.snow.css';
import Delta from 'quill-delta';

function AddIdea() {
  const navigate = useNavigate();
  const [titolo, setTitolo] = useState('');
  const [descrizione, setDescrizione] = useState(new Delta()); // Inizializza con un oggetto Delta

  const { username } = useContext(AuthContext);

  const handleReset = () => {
    setTitolo('');
    setDescrizione(new Delta()); // Reset descrizione a Delta vuoto
  };

  const goHome = () => {
    navigate('/home');
  };

  async function addidea(event) {
    event.preventDefault();

    if (!username) {
      alert("Devi essere loggato per aggiungere un'idea.");
      return;
    }

    try {
      const plainText = descrizione.ops.map(op => op.insert || '').join('').trim();

      await axios.put(`http://localhost:8080/idea/add/${username}`, {
        titolo: titolo,
        descrizione: plainText, // Passiamo direttamente l'oggetto JSON
      });
      alert("Idea aggiunta correttamente!");
      handleReset();
    } catch (err) {
      alert("Si è verificato un errore durante l'aggiunta dell'idea.");
      console.error(err);
    }
  }

  const countVisibleCharacters = (value) => {
    const plainText = value.reduce((acc, op) => acc + (op.insert || ""), "");
    return plainText.trim().length;
  };

  const handleEditorChange = (value) => {
    const charLimit = 400;
    const plainTextLength = countVisibleCharacters(value.ops); // Calcolo caratteri visibili

    if (plainTextLength <= charLimit) {
      setDescrizione(value); // Manteniamo l'intero oggetto Delta
    } else {
      alert('Hai raggiunto il limite massimo di 400 caratteri!');
    }
  };

  return (
    <div className='wrapper addidea'>
      <p className="title-idea">A cosa stai pensando?</p>
      <button className="close-button" onClick={goHome}>✖</button>

      <header className="header">
        <div className="profile">
          <img src="./Images/user.png" alt="User Icon" className="addidea-image" />
          <p className="username">{username ? username : "Ospite"}</p>
        </div>
      </header>

      <div className="input-idea">
        <input type="text" id="titolo" placeholder='Inserisci titolo'
          value={titolo} onChange={(event) => setTitolo(event.target.value)} required />
      </div>

      <div className="input-idea">
      <ReactQuill
  value={descrizione}
  onChange={(content, delta, source, editor) => handleEditorChange(editor.getContents())}
  modules={{
    toolbar: [
      ['bold', 'italic', 'underline'],  // Solo grassetto e corsivo
      ['link'],  // Solo link ipertestuali
    ],
  }}
  theme="snow"
  style={{
    minHeight: '150px',
    height: '200px',
    overflow: 'auto',
    width: '600px',
    overflowY: 'auto',
    resize: 'none',
    position: 'relative',
    bottom: '-15px',
    background: "white",
    
  }}
/>


        <p className="char-counter">
          {countVisibleCharacters(descrizione.ops)}/400
        </p>
      </div>
      <div className='button-container'>
        <button type="button" className="reset-button" onClick={handleReset}>RESET</button>
        <button type="submit" className="confirm-button" onClick={addidea}>CONFERMA</button>
      </div>
    </div>
  );
}

export default AddIdea;
