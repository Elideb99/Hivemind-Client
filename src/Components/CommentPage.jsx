import { useLocation } from 'react-router-dom';
import './CommentPage.css';
import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { AuthContext } from '../AuthContext';

function CommentPage() {
  const location = useLocation();
  const { titolo, descrizione } = location.state;
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { username } = useContext(AuthContext);

  const [newComment, setNewComment] = useState("");

  const goHome = () => {
    navigate('/home');
  };

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`http://localhost:8080/commento/${titolo}`);
        if (!response.ok) {
          throw new Error('Errore nel recupero dei commenti');
        }
        const data = await response.json();
        setComments(data); // Salva i commenti nello stato
      } catch (error) {
        console.error('Errore:', error);
        setError('Impossibile caricare i commenti.');
      } finally {
        setLoading(false); // Aggiorna lo stato di caricamento
      }
    };

    fetchComments();
  }, [titolo]);

  async function addComment(event) {
    event.preventDefault();

    // Controlla se lo username è presente
    if (!username) {
      alert("Devi essere loggato per aggiungere un commento");
      return;
    }

    // Controlla che il commento non sia vuoto
    if (!newComment.trim()) {
      alert("Il commento non può essere vuoto");
      return;
    }

    try {
      // Effettua la richiesta al backend
      await axios.put(`http://localhost:8080/commento/add/${titolo}`, {
        testo: newComment, // Testo del nuovo commento
        autore: username,  // Username dell'utente
      });

      // Aggiorna la lista dei commenti localmente
      setComments((prevComments) => [
        ...prevComments,
        { testo: newComment, autore: username },
      ]);

      // Resetta il campo del nuovo commento
      setNewComment("");
      alert("Commento aggiunto correttamente!");

    } catch (err) {
      alert("Si è verificato un errore durante l'aggiunta di un commento.");
      console.error(err);
    }
  }

  return (
    <>
      <div className="top-barcomment">
        <div className="profilecomment">
          <img src="./Images/user.png" alt="User Icon" className="comment-image" />
          <p className="usernamecomment">{username ? username : "Ospite"}</p>
        </div>
        <a className="logo-link"></a>
        <img src="./Images/open-mind.png" alt="HiveMind Logo" className="logo" onClick={goHome} />
      </div>

      <div className="idea-details">
        <p><strong>Titolo:</strong> {titolo}</p>
        <p><strong>Descrizione:</strong> {descrizione}</p>
        <p><strong>By:</strong> {username}</p>

        <div className="comment-box-container">
          <textarea
            className="comment-box"
            placeholder="Cosa ne pensi? Scrivi un commento..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          ></textarea>
        </div>

        <div className='buttoninvia-container'>
          <button type="button" className="conferma-button" onClick={addComment}>
            Invia
          </button>
        </div>
      </div>

      <titolop>Commenti</titolop>
      <div className="comments-section">
        {loading ? (
          <p>Caricamento commenti...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : comments.length === 0 ? (
          <p>Non ci sono ancora commenti per questa idea.</p>
        ) : (
          comments.map((comment, index) => (
            <div key={index} className="comments">
              <p><strong>Autore:</strong> {comment.autore}</p>
              <p><strong>Testo:</strong> {comment.testo}</p>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default CommentPage;
