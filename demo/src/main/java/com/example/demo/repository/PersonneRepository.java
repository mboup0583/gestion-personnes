package com.example.demo.repository;

import com.example.demo.entity.Personne;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PersonneRepository extends JpaRepository<Personne, Long> {
    
    // Rechercher par nom (contient)
    List<Personne> findByNomContainingIgnoreCase(String nom);
    
    // Rechercher par prénom (contient)
    List<Personne> findByPrenomContainingIgnoreCase(String prenom);
    
    // Rechercher par nom ou prénom
    @Query("SELECT p FROM Personne p WHERE LOWER(p.nom) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.prenom) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Personne> findByNomOrPrenomContaining(@Param("keyword") String keyword);
}
