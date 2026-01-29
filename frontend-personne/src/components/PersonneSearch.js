import React, { useState } from 'react';
import { personneGraphQLService } from '../services/graphqlApi';

const PersonneSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await personneGraphQLService.searchPersonnesByNom(searchTerm);
      setResults(data);
    } catch (err) {
      setError('Erreur lors de la recherche');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <h2>🔍 Rechercher des Personnes (GraphQL)</h2>
      
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Entrez un nom..."
          className="search-input"
        />
        <button type="submit" className="btn-search" disabled={loading}>
          {loading ? 'Recherche...' : '🔍 Rechercher'}
        </button>
      </form>

      {loading && <div className="loading">Recherche en cours...</div>}
      {error && <div className="error">{error}</div>}

      {results.length > 0 && (
        <div className="results-section">
          <h3>📊 Résultats ({results.length})</h3>
          <table className="personne-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Adresse</th>
                <th>Téléphone</th>
              </tr>
            </thead>
            <tbody>
              {results.map((personne) => (
                <tr key={personne.id}>
                  <td>{personne.nom}</td>
                  <td>{personne.prenom}</td>
                  <td>{personne.adresse}</td>
                  <td>{personne.telephone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && searchTerm && results.length === 0 && (
        <div className="no-results">Aucun résultat trouvé pour "{searchTerm}"</div>
      )}
    </div>
  );
};

export default PersonneSearch;
