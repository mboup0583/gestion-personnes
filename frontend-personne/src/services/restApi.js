import axios from 'axios';

const REST_API_URL = 'http://localhost:8080/api';

const restApi = axios.create({
  baseURL: REST_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const personneRestService = {
  // CREATE - Ajouter
  createPersonne: (personne) => restApi.post('/personnes', personne),
  
  // UPDATE - Modifier
  updatePersonne: (id, personne) => restApi.put(`/personnes/${id}`, personne),
  
  // DELETE - Supprimer
  deletePersonne: (id) => restApi.delete(`/personnes/${id}`),
  
  // READ - Récupérer une personne
  getPersonne: (id) => restApi.get(`/personnes/${id}`),
  
  // LIST - Récupérer toutes (pour vérification)
  getAllPersonnes: () => restApi.get('/personnes'),
};
