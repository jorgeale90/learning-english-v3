import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AOS from 'aos';

const MatchingGame = () => {
  const { t } = useTranslation();
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matches, setMatches] = useState([]);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 500 });
  }, []);

  const gameData = [
    { id: 1, term: "Break the ice", meaning: "Iniciar una conversación en situación incómoda" },
    { id: 2, term: "Piece of cake", meaning: "Algo muy fácil de hacer" },
    { id: 3, term: "Cool", meaning: "Bueno, aceptable, de moda" },
    { id: 4, term: "Thumbs up", meaning: "Gesto de aprobación" },
    { id: 5, term: "Small talk", meaning: "Conversación ligera sobre temas triviales" },
    { id: 6, term: "ASAP", meaning: "Lo antes posible (As Soon As Possible)" },
  ];

  const [leftItems] = useState(gameData.map(item => ({ id: item.id, text: item.term })));
  const [rightItems] = useState(
    [...gameData].sort(() => Math.random() - 0.5).map(item => ({ id: item.id, text: item.meaning }))
  );

  const handleLeftClick = (item) => {
    if (matches.find(m => m.left === item.id)) return;
    setSelectedLeft(item);
  };

  const handleRightClick = (item) => {
    if (matches.find(m => m.right === item.id)) return;
    setSelectedRight(item);
  };

  useEffect(() => {
    if (selectedLeft && selectedRight) {
      setAttempts(prev => prev + 1);

      if (selectedLeft.id === selectedRight.id) {
        setMatches([...matches, { left: selectedLeft.id, right: selectedRight.id }]);
        setScore(score + 10);

        if (matches.length + 1 === gameData.length) {
          setTimeout(() => setShowResult(true), 500);
        }
      }

      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 1000);
    }
  }, [selectedLeft, selectedRight]);

  const resetGame = () => {
    setMatches([]);
    setScore(0);
    setAttempts(0);
    setShowResult(false);
    setSelectedLeft(null);
    setSelectedRight(null);
  };

  const isMatched = (id, side) => {
    return matches.find(m => m[side] === id);
  };

  const isSelected = (item, side) => {
    return side === 'left' ? selectedLeft?.id === item.id : selectedRight?.id === item.id;
  };

  const getItemClass = (item, side) => {
    const baseClass = "p-4 rounded-lg cursor-pointer transition-all duration-300 text-center font-medium";

    if (isMatched(item.id, side)) {
      return `${baseClass} bg-green-100 border-2 border-green-500 text-green-800`;
    }

    if (isSelected(item, side)) {
      if (selectedLeft && selectedRight && selectedLeft.id !== selectedRight.id) {
        return `${baseClass} bg-red-100 border-2 border-red-500 text-red-800 shake`;
      }
      return `${baseClass} bg-blue-100 border-2 border-blue-500 text-blue-800`;
    }

    return `${baseClass} bg-white border-2 border-gray-300 hover:border-yellow-500 hover:shadow-lg`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-8" data-aos="fade-down">
          <h1 className="text-4xl font-bold text-darken mb-4">🎯 Matching Game</h1>
          <p className="text-xl text-gray-600 mb-4">Match the English expressions with their Spanish meanings</p>
          <div className="flex justify-center gap-8 text-lg">
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-semibold text-darken">Score: </span>
              <span className="text-yellow-500 font-bold">{score}</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-semibold text-darken">Attempts: </span>
              <span className="text-blue-500 font-bold">{attempts}</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-semibold text-darken">Matched: </span>
              <span className="text-green-500 font-bold">{matches.length}/{gameData.length}</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div data-aos="fade-right">
            <h2 className="text-2xl font-bold text-darken mb-4 text-center">English Terms</h2>
            <div className="space-y-3">
              {leftItems.map((item, index) => (
                <div
                  key={item.id}
                  data-aos="fade-right"
                  data-aos-delay={index * 100}
                  className={getItemClass(item, 'left')}
                  onClick={() => handleLeftClick(item)}
                >
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <div data-aos="fade-left">
            <h2 className="text-2xl font-bold text-darken mb-4 text-center">Spanish Meanings</h2>
            <div className="space-y-3">
              {rightItems.map((item, index) => (
                <div
                  key={item.id}
                  data-aos="fade-left"
                  data-aos-delay={index * 100}
                  className={getItemClass(item, 'right')}
                  onClick={() => handleRightClick(item)}
                >
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {showResult && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-aos="zoom-in">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-darken mb-4">Congratulations!</h2>
              <p className="text-xl text-gray-600 mb-6">
                You completed the game with a score of <span className="text-yellow-500 font-bold">{score}</span> points
                in <span className="text-blue-500 font-bold">{attempts}</span> attempts!
              </p>
              <div className="space-y-3">
                <button
                  onClick={resetGame}
                  className="w-full bg-yellow-500 text-white py-3 px-6 rounded-full font-bold hover:bg-yellow-600 transition"
                >
                  Play Again
                </button>
                <a
                  href="#exercises"
                  className="block w-full bg-gray-200 text-darken py-3 px-6 rounded-full font-bold hover:bg-gray-300 transition"
                >
                  Back to Exercises
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="text-center" data-aos="fade-up">
          <button
            onClick={resetGame}
            className="bg-blue-500 text-white py-3 px-8 rounded-full font-bold hover:bg-blue-600 transition transform hover:scale-105"
          >
            Reset Game
          </button>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .shake {
          animation: shake 0.5s;
        }
      `}</style>
    </div>
  );
};

export default MatchingGame;
