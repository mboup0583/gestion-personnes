import React, { useState, useEffect } from 'react';
import { personneGraphQLService } from '../services/graphqlApi';
import { personneRestService } from '../services/restApi';
import { Link, useNavigate } from 'react-router-dom';

const PersonneList = () => {
  const [personnes, setPersonnes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPersonnes();
  }, []);

  const fetchPersonnes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await personneGraphQLService.getPersonnes();
      setPersonnes(data);
    } catch (err) {
      setError('Erreur lors du chargement des personnes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette personne ?')) {
      try {
        await personneRestService.deletePersonne(id);
        fetchPersonnes(); // Rafraîchir la liste
      } catch (err) {
        console.error('Erreur lors de la suppression:', err);
        alert('Erreur lors de la suppression');
      }
    }
  };

  if (loading) return <div className="loading">Chargement...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="personne-list">
      <h2>📋 Liste des Personnes (GraphQL)</h2>
      
      <div className="actions">
        <button onClick={fetchPersonnes} className="btn-refresh">
          🔄 Rafraîchir
        </button>
        <Link to="/add" className="btn-add">
          ➕ Ajouter une personne
        </Link>
      </div>
      
      {personnes.length === 0 ? (
        <div className="empty-message">Aucune personne trouvée</div>
      ) : (
        <table className="personne-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Téléphone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {personnes.map((personne) => (
              <tr key={personne.id}>
                <td>{personne.id}</td>
                <td>{personne.nom}</td>
                <td>{personne.prenom}</td>
                <td>{personne.telephone}</td>
                <td className="action-buttons">
                  <button 
                    onClick={() => navigate(`/edit/${personne.id}`)}
                    className="btn-edit"
                  >
                    ✏️ Modifier
                  </button>
                  <button 
                    onClick={() => handleDelete(personne.id)}
                    className="btn-delete"
                  >
                    🗑️ Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PersonneList;
