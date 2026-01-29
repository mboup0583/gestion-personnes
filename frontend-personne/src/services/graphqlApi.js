const GRAPHQL_URL = 'http://localhost:8080/graphql';

export const personneGraphQLService = {
  getPersonnes: async () => {
    const query = `
      query {
        personnes {
          id
          nom
          prenom
          dateNaissance
          adresse
          telephone
        }
      }
    `;
    
    console.log('Envoi requête GraphQL à:', GRAPHQL_URL);
    
    try {
      const response = await fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ query }),
        mode: 'cors',
      });
      
      console.log('Réponse reçue, status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Erreur HTTP:', response.status, errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const result = await response.json();
      console.log('Résultat GraphQL:', result);
      
      if (result.errors) {
        console.error('Erreurs GraphQL:', result.errors);
        throw new Error(result.errors[0].message);
      }
      
      return result.data.personnes;
    } catch (error) {
      console.error('Erreur complète:', error);
      throw error;
    }
  },

  searchPersonnesByNom: async (nom) => {
    const query = `
      query SearchPersonnes($nom: String!) {
        personnesParNom(nom: $nom) {
          id
          nom
          prenom
          dateNaissance
          adresse
          telephone
        }
      }
    `;
    
    console.log('Recherche GraphQL avec nom:', nom);
    
    try {
      const response = await fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          query,
          variables: { nom }
        }),
        mode: 'cors',
      });
      
      console.log('Réponse recherche, status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Erreur HTTP recherche:', response.status, errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const result = await response.json();
      console.log('Résultat recherche:', result);
      
      if (result.errors) {
        console.error('Erreurs GraphQL recherche:', result.errors);
        throw new Error(result.errors[0].message);
      }
      
      return result.data.personnesParNom;
    } catch (error) {
      console.error('Erreur complète recherche:', error);
      throw error;
    }
  },
};
