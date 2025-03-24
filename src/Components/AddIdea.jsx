import React, { useContext, useState } from 'react';
import './AddIdea.css';
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import axios from "axios";
import ReactQuill from 'react-quill'; 
import 'react-quill/dist/quill.snow.css';
import TurndownService from 'turndown';



function AddIdea() {
  const navigate = useNavigate();
  const [titolo, setTitolo] = useState('');
  const [descrizione, setDescrizione] = useState('');

  const { username } = useContext(AuthContext);

  const handleReset = () => {
    setTitolo('');
    setDescrizione('');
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
     // const plainTextDescrizione = descrizione.replace(/<[^>]+>/g, '').trim(); // Rimuove i tag HTML

      const turndownService = new TurndownService();
      turndownService.addRule('preserveLinks', {
        filter: ['a'],
        replacement: (content, node) => `[${content}](${node.getAttribute('href')})`
      });
  
      const markdownDescrizione = turndownService.turndown(descrizione); // Converte HTML in Markdown

      await axios.put(`http://localhost:8080/idea/add/${username}`, {
        titolo: titolo,
        //descrizione: plainTextDescrizione, // Invia solo testo pulito
        descrizione:markdownDescrizione,
      });
  
      alert("Idea aggiunta correttamente!");
      handleReset();
    } catch (err) {
      alert("Si è verificato un errore durante l'aggiunta dell'idea.");
      console.error(err);
    }
  }
  

  const countVisibleCharacters = (value) => {
    const plainText = value.replace(/<[^>]+>/g, ''); 
    return plainText.trim().length;
  };

  const handleEditorChange = (value) => {
    const charLimit = 400;
    const plainTextLength = countVisibleCharacters(value);

    if (plainTextLength <= charLimit) {
      setDescrizione(value); 
    } else {
      alert('Hai raggiunto il limite massimo di 400 caratteri!');
    }
  };

  return (
    <div>
      <div className="top-barad">
        <img src="./Images/open-mind.png" alt="HiveMind Logo" className="logo" onClick={goHome} />
        <div className="profile">
          <img src="./Images/user.png" alt="User Icon" className="addidea-image" />
          <p className="username">{username ? username : "Ospite"}</p>
        </div>
      </div>

      <div className="add-content">
        <div className="idea-box">
          <p className="domanda">A cosa stai pensando?</p>
          <div className="titolo-idea">
            <input type="text" id="titolo" placeholder="Inserisci titolo"
              value={titolo} onChange={(event) => setTitolo(event.target.value)} required />
          </div>

          <div className="descrizione-idea">
            <ReactQuill
              value={descrizione}
              onChange={(editor) => handleEditorChange(editor)}
              modules={{
                toolbar: [
                  ['bold', 'italic', 'underline'],  
                  ['link'],
                ],
              }}
              theme="snow"
              style={{
                minHeight: '170px',
                height: '200px',
                overflow: 'auto',
                width: '100%',
                overflowY: 'auto',
                resize: 'none',
                position: 'relative',
                bottom: '-15px',
                background: "white",
              }}
              placeholder="Descrivi la tua idea qui..."
            />
          </div>

          <p className="char-counter">
            {countVisibleCharacters(descrizione)}/400
          </p>

          <div className="button-container">
            <button type="button" className="reset-button" onClick={handleReset}>RESET</button>
            <button type="submit" className="confirm-button" onClick={addidea}>CONFERMA</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddIdea;