import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PersonneList from './components/PersonneList';
import PersonneForm from './components/PersonneForm';
import PersonneSearch from './components/PersonneSearch';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>👥 Gestion des Personnes</h1>
          <ul className="nav-links">
            <li><Link to="/">📋 Liste (GraphQL)</Link></li>
            <li><Link to="/add">➕ Ajouter (REST)</Link></li>
            <li><Link to="/search">🔍 Rechercher (GraphQL)</Link></li>
          </ul>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<PersonneList />} />
            <Route path="/add" element={<PersonneForm />} />
            <Route path="/edit/:id" element={<PersonneForm />} />
            <Route path="/search" element={<PersonneSearch />} />
          </Routes>
        </div>

        <footer className="footer">
          <p>Projet Examen - Spring Boot + React</p>
          <p>REST pour CRUD | GraphQL pour Lister/Rechercher</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
