import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import ActivityList from './components/ActivityList';
import AddActivity from './components/AddActivity';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<ActivityList />} />
          <Route path="/add" element={<AddActivity />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

