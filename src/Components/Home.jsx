import { useEffect, useState } from 'react';
import './Home.css';
import { FaPlus,FaHome,FaUser,FaThumbsUp, FaThumbsDown, FaComment } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';



function Home() {
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]); 
  const [currentPage, setCurrentPage] = useState(1); // Stato per la pagina corrente
  const itemsPerPage = 10; // Numero massimo di elementi per pagina

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = ideas.slice(indexOfFirstItem, indexOfLastItem);

  // Funzioni per cambiare pagina
  const nextPage = () => {
    if (currentPage < Math.ceil(ideas.length / itemsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };


  const goToAggiungiIdea = () => {
    navigate('/addidea');
}

useEffect(() => {
  fetch('http://localhost:8080/ideadto/get-all') // Cambia con l'URL del tuo backend
    .then((response) => {
      if (!response.ok) {
        throw new Error('Errore nel recupero delle idee');
      }
      return response.json();
    })
    .then((data) => setIdeas(data)) // Imposta lo stato con i dati ricevuti
    .catch((error) => console.error('Errore:', error));
}, []);






    return (
      <div className="wrapper home">
        <p className="title"></p> 

      <div className="pagination-controls">
        <button onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </button>
        <span>
          Page {currentPage} of {Math.ceil(ideas.length / itemsPerPage)}
        </span>
        <button
          onClick={nextPage}
          disabled={currentPage === Math.ceil(ideas.length / itemsPerPage)}
        >
          Next
        </button>
      </div>


        <div className="idea-list">
        {ideas.map((idea, index) => (
          <div key={index} className="idea-item">
            <img
              src="./Images/user.png" // Immagine di default
              alt="Default"
              className="idea-image"
            />
            <div className="idea-content">
              <h3 className="idea-title">{idea.titolo}</h3>
              <p className="idea-description">{idea.descrizione}</p>
              <p className="idea-username">By: {idea.username}</p>
            </div>
          </div>
        ))}
      </div>





        <div className="bottom-bar">
          <FaHome className="bottom-icon" onClick={()=> window.location.reload()} />
          <FaPlus className="plus-icon" onClick={goToAggiungiIdea} />
          <FaUser className="bottom-icon" />
        </div>
       
        </div>
   
    );
  }
  export default Home;