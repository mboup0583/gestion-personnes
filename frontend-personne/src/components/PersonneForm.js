import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { personneRestService } from '../services/restApi';

const PersonneForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    dateNaissance: '',
    adresse: '',
    telephone: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPersonne = useCallback(async () => {
    try {
      setLoading(true);
      const response = await personneRestService.getPersonne(id);
      const personne = response.data;
      
      const formattedDate = personne.dateNaissance 
        ? personne.dateNaissance.split('T')[0]
        : '';
      
      setFormData({
        nom: personne.nom || '',
        prenom: personne.prenom || '',
        dateNaissance: formattedDate,
        adresse: personne.adresse || '',
        telephone: personne.telephone || ''
      });
    } catch (err) {
      setError('Erreur lors du chargement de la personne');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (isEditMode) {
      fetchPersonne();
    }
  }, [isEditMode, fetchPersonne]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEditMode) {
        await personneRestService.updatePersonne(id, formData);
      } else {
        await personneRestService.createPersonne(formData);
      }
      navigate('/');
    } catch (err) {
      setError('Erreur lors de la sauvegarde');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) return <div className="loading">Chargement...</div>;

  return (
    <div className="form-container">
      <h2>{isEditMode ? '✏️ Modifier' : '➕ Ajouter'} une Personne (REST)</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nom *</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
            disabled={loading}
            placeholder="Entrez le nom"
          />
        </div>
        
        <div className="form-group">
          <label>Prénom *</label>
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            required
            disabled={loading}
            placeholder="Entrez le prénom"
          />
        </div>
        
        <div className="form-group">
          <label>Date de naissance</label>
          <input
            type="date"
            name="dateNaissance"
            value={formData.dateNaissance}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        
        <div className="form-group">
          <label>Adresse</label>
          <input
            type="text"
            name="adresse"
            value={formData.adresse}
            onChange={handleChange}
            disabled={loading}
            placeholder="Entrez l'adresse"
          />
        </div>
        
        <div className="form-group">
          <label>Téléphone</label>
          <input
            type="text"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            disabled={loading}
            placeholder="Entrez le téléphone"
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'En cours...' : (isEditMode ? 'Mettre à jour' : 'Créer')}
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="btn-cancel"
            disabled={loading}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};

export default PersonneForm;
