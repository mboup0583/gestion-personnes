package com.example.demo.service;

import com.example.demo.entity.Personne;
import com.example.demo.repository.PersonneRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PersonneService {

    @Autowired
    private PersonneRepository personneRepository;

    public List<Personne> getAllPersonnes() {
        return personneRepository.findAll();
    }

    public Optional<Personne> getPersonneById(Long id) {
        return personneRepository.findById(id);
    }

    public Personne savePersonne(Personne personne) {
        return personneRepository.save(personne);
    }

    public Personne updatePersonne(Long id, Personne personneDetails) {
        Personne personne = personneRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Personne non trouvée"));
        personne.setNom(personneDetails.getNom());
        personne.setPrenom(personneDetails.getPrenom());
        personne.setDateNaissance(personneDetails.getDateNaissance());
        personne.setAdresse(personneDetails.getAdresse());
        personne.setTelephone(personneDetails.getTelephone());
        return personneRepository.save(personne);
    }

    public void deletePersonne(Long id) {
        personneRepository.deleteById(id);
    }

    // Nouvelles méthodes pour GraphQL
    public List<Personne> findByNomContaining(String nom) {
        return personneRepository.findByNomContainingIgnoreCase(nom);
    }

    public List<Personne> findByPrenomContaining(String prenom) {
        return personneRepository.findByPrenomContainingIgnoreCase(prenom);
    }

    public List<Personne> findByNomOrPrenomContaining(String keyword) {
        return personneRepository.findByNomOrPrenomContaining(keyword);
    }
}
