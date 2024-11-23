
import { useLocation } from 'react-router-dom';
import './CommentPage.css';
import React, { useState, useEffect,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { AuthContext } from '../AuthContext';



function CommentPage()
{
    const location = useLocation();
    const { titolo, descrizione } = location.state; 
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { username } = useContext(AuthContext);

    const [newComment, setNewComment] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const commentsPerPage = 5; // Numero massimo di commenti per pagina
    const indexOfLastComment = currentPage * commentsPerPage;
    const indexOfFirstComment = indexOfLastComment - commentsPerPage;
    const currentComments = comments.slice(indexOfFirstComment, indexOfLastComment);





    const goHome = () => {
      navigate('/home');
  }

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
      setCurrentPage(Math.ceil((comments.length + 1) / commentsPerPage)); // Vai all'ultima pagina
      alert("Commento aggiunto correttamente!");

    } catch (err) {
      alert("Si è verificato un errore durante l'aggiunta di un commento.");
      console.error(err);
    }
  }
  
const totalPages = Math.ceil(comments.length / commentsPerPage);

const handleNextPage = () => {
  if (currentPage < totalPages) {
    setCurrentPage(currentPage + 1);
  }
};

const handlePreviousPage = () => {
  if (currentPage > 1) {
    setCurrentPage(currentPage - 1);
  }
};


    


    return (
        <div className="wrapper comment">

             <header className="header">
            <div className="profilecomment">
            <img src="./Images/user.png" alt="User Icon" className="comment-image" />
           <p className="usernamecomment">{username ? username : "Ospite"}</p>
           </div>
          </header>


           <button class="close-button" onClick={goHome}>✖</button>
          <titoloc>Cosa ne pensi?</titoloc>
          <div className="idea-details">
            <p><strong>Titolo:</strong> {titolo}</p>
            <p><strong>Descrizione:</strong> {descrizione}</p>
            <p><strong>By:</strong> {username}</p>

            <textarea
            className="comment-box"
            placeholder="Scrivi un commento..."
            value={newComment}
             onChange={(e) => setNewComment(e.target.value)} // Aggiorna lo stato con il valore dell'input
            ></textarea>


<div className='buttoninvia-container'>
<button type="button" class="conferma-button" onClick={addComment}>Invia</button>
</div>
          </div>
          <titolop>Commenti</titolop>
         
          <div className="comments-section">
  {loading ? (
    <p>Caricamento commenti...</p>
  ) : error ? (
    <p className="error-message">{error}</p>
  ) : currentComments.length === 0 ? (
    <p>Non ci sono ancora commenti per questa idea.</p>
  ) : (
    currentComments.map((comment, index) => (
      <div key={index} className="comments">
        <p><strong>Autore:</strong> {comment.autore}</p>
        <p><strong>Testo:</strong> {comment.testo}</p>
      </div>
    ))
  )}
  {/* Controlli di navigazione */}
  <div className="paginationc-controls">
    <button 
      className="paginationc-button" 
      onClick={handlePreviousPage} 
      disabled={currentPage === 1}
    >
      Precedente
    </button>
    <span>Pagina {currentPage} di {totalPages}</span>
    <button 
      className="paginationc-button" 
      onClick={handleNextPage} 
      disabled={currentPage === totalPages}
    >
      Successiva
    </button>
  </div>
  </div>

          

         
                        
        </div>
      );
}


export default CommentPage;