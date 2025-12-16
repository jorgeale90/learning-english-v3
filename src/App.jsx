import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './i18n/config';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Glossary from './components/Glossary';
import Exercises from './components/Exercises';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Import exercise components
import MatchingGame from './components/exercises/MatchingGame';
import CulturalScenarios from './components/exercises/CulturalScenarios';
import TranslationChallenge from './components/exercises/TranslationChallenge';
import ContextQuiz from './components/exercises/ContextQuiz';
import PracticePerfect from './components/exercises/PracticePerfect';

function HomePage() {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);

  return (
    <>
      <Hero />
      <Features />
      <Glossary />
      <Exercises />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/exercise/matching" element={<MatchingGame />} />
          <Route path="/exercise/scenarios" element={<CulturalScenarios />} />
          <Route path="/exercise/translation" element={<TranslationChallenge />} />
          <Route path="/exercise/context" element={<ContextQuiz />} />
          <Route path="/exercise/practice" element={<PracticePerfect />} />
        </Routes>
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;
