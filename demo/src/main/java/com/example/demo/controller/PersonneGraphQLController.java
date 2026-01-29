package com.example.demo.controller;

import com.example.demo.entity.Personne;
import com.example.demo.service.PersonneService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
public class PersonneGraphQLController {

    @Autowired
    private PersonneService personneService;

    @QueryMapping
    public List<Personne> personnes() {
        System.out.println("GraphQL: Getting all personnes");
        return personneService.getAllPersonnes();
    }

    @QueryMapping
    public Personne personne(@Argument String id) {  // Changed to String for ID
        System.out.println("GraphQL: Getting personne with id: " + id);
        Long longId = Long.parseLong(id);
        return personneService.getPersonneById(longId).orElse(null);
    }

    @QueryMapping
    public List<Personne> personnesParNom(@Argument String nom) {
        System.out.println("GraphQL: Searching personnes with nom: " + nom);
        return personneService.findByNomContaining(nom);
    }
}
