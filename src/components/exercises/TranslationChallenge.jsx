import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AOS from 'aos';

const TranslationChallenge = () => {
  const { t } = useTranslation();
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 500 });
  }, []);

  const challenges = [
    {
      id: 1,
      type: "idiom",
      english: "It's raining cats and dogs",
      context: "Weather condition",
      correctAnswers: [
        "está lloviendo mucho",
        "llueve a cántaros",
        "está lloviendo muy fuerte",
        "llueve muchísimo"
      ],
      wrongTranslation: "Están lloviendo gatos y perros",
      explanation: "This is an English idiom meaning 'it's raining very heavily'. Translating it literally loses the meaning. The cultural equivalent in Spanish would be 'llueve a cántaros' or simply 'llueve mucho'.",
      culturalNote: "English has many animal-based idioms that don't exist in Spanish. Always look for the meaning, not word-for-word translation.",
      hint: "Think about what it means, not the literal words"
    },
    {
      id: 2,
      type: "context",
      english: "She's expecting",
      context: "About a woman at work",
      correctAnswers: [
        "está embarazada",
        "espera un bebé",
        "está esperando un bebé",
        "va a tener un bebé"
      ],
      wrongTranslation: "Ella está esperando",
      explanation: "In English, 'expecting' without an object is a euphemism for being pregnant. A literal translation misses this cultural meaning entirely.",
      culturalNote: "English uses many euphemisms, especially around sensitive topics. Understanding context is key to proper translation.",
      hint: "This is a euphemism - what might she be expecting?"
    },
    {
      id: 3,
      type: "slang",
      english: "That concert was sick!",
      context: "Excited teenager talking about a music event",
      correctAnswers: [
        "el concierto estuvo increíble",
        "el concierto fue genial",
        "el concierto estuvo brutal",
        "el concierto fue alucinante"
      ],
      wrongTranslation: "Ese concierto estaba enfermo",
      explanation: "In modern slang, 'sick' can mean 'awesome' or 'amazing', the opposite of its literal meaning. Context (excited teenager) tells us it's positive.",
      culturalNote: "Slang meanings change rapidly and vary by generation. 'Sick', 'wicked', 'bad' can all mean 'good' in different contexts!",
      hint: "The teenager is excited - is this positive or negative?"
    },
    {
      id: 4,
      type: "idiom",
      english: "Let's touch base next week",
      context: "Business email",
      correctAnswers: [
        "hablemos la próxima semana",
        "nos ponemos en contacto la próxima semana",
        "contactémonos la próxima semana",
        "comuniquémonos la próxima semana"
      ],
      wrongTranslation: "Toquemos la base la próxima semana",
      explanation: "'Touch base' is business jargon meaning to make contact or check in. The baseball metaphor doesn't translate to Spanish business culture.",
      culturalNote: "Business English is full of sports metaphors (baseball, golf) that may not resonate in other cultures. Focus on the intended meaning.",
      hint: "Think about business communication, not sports"
    },
    {
      id: 5,
      type: "idiom",
      english: "Don't cry over spilled milk",
      context: "Advice after a mistake",
      correctAnswers: [
        "no llores por la leche derramada",
        "lo hecho hecho está",
        "no tiene sentido lamentarse",
        "no vale la pena lamentarse por lo que ya pasó"
      ],
      wrongTranslation: "No llores sobre la leche derramada",
      explanation: "While this idiom exists in both languages, the form differs slightly. In Spanish it's more common to say 'lo hecho, hecho está' (what's done is done) or use the exact equivalent 'no llores por la leche derramada'.",
      culturalNote: "Some idioms do transfer between languages, but even then, one culture may prefer a different expression with the same meaning.",
      hint: "This idiom exists in Spanish too, but what's the natural way to say it?"
    }
  ];

  const handleSubmit = () => {
    if (!userAnswer.trim()) return;

    const challenge = challenges[currentChallenge];
    const normalizedAnswer = userAnswer.toLowerCase().trim();
    const correct = challenge.correctAnswers.some(answer =>
      normalizedAnswer.includes(answer.toLowerCase()) ||
      answer.toLowerCase().includes(normalizedAnswer)
    );

    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(score + 20);
    }
  };

  const handleNext = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
      setUserAnswer('');
      setShowFeedback(false);
      setIsCorrect(false);
    } else {
      setCompleted(true);
    }
  };

  const resetChallenge = () => {
    setCurrentChallenge(0);
    setUserAnswer('');
    setShowFeedback(false);
    setScore(0);
    setCompleted(false);
    setIsCorrect(false);
  };

  const challenge = challenges[currentChallenge];

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 flex items-center justify-center pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center" data-aos="zoom-in">
            <div className="text-6xl mb-4">
              {score >= 80 ? '🌟' : score >= 60 ? '👏' : '📖'}
            </div>
            <h2 className="text-4xl font-bold text-darken mb-4">
              {score >= 80 ? 'Outstanding!' : score >= 60 ? 'Well Done!' : 'Keep Practicing!'}
            </h2>
            <p className="text-2xl text-gray-600 mb-6">
              Final Score: <span className="text-yellow-500 font-bold">{score}/100</span>
            </p>
            <p className="text-lg text-gray-600 mb-8">
              {score >= 80 && "Excellent translation skills! You understand cultural nuances well."}
              {score >= 60 && score < 80 && "Good job! Keep practicing to master cultural translation."}
              {score < 60 && "Translation takes practice. Remember to consider cultural context, not just words!"}
            </p>
            <div className="space-y-3">
              <button
                onClick={resetChallenge}
                className="w-full bg-yellow-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-yellow-600 transition transform hover:scale-105"
              >
                Try Again
              </button>
              <a
                href="#exercises"
                className="block w-full bg-gray-200 text-darken py-4 px-6 rounded-full font-bold text-lg hover:bg-gray-300 transition"
              >
                Back to Exercises
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8" data-aos="fade-down">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-darken">🔄 Translation Challenge</h1>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-semibold text-darken">Score: </span>
              <span className="text-yellow-500 font-bold">{score}</span>
            </div>
          </div>
          <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-full transition-all duration-500"
              style={{ width: `${((currentChallenge + 1) / challenges.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-center mt-2 text-gray-600">
            Challenge {currentChallenge + 1} of {challenges.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8" data-aos="fade-up">
          <div className="mb-6">
            <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
              {challenge.type.toUpperCase()}
            </span>
          </div>

          <div className="mb-8">
            <h3 className="text-sm text-gray-600 mb-2">Context:</h3>
            <p className="text-lg text-gray-700 italic mb-4">{challenge.context}</p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">English Expression:</h3>
              <p className="text-2xl font-bold text-darken">{challenge.english}</p>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                Translate this to Spanish (considering cultural context):
              </label>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={showFeedback}
                placeholder="Type your translation here..."
                className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-yellow-500 focus:outline-none text-lg resize-none"
                rows="3"
              />
            </div>

            {!showFeedback && (
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-xl mb-6">
                <p className="text-sm text-gray-700">
                  💡 <strong>Hint:</strong> {challenge.hint}
                </p>
              </div>
            )}

            {!showFeedback ? (
              <button
                onClick={handleSubmit}
                disabled={!userAnswer.trim()}
                className="w-full bg-yellow-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-yellow-600 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Translation
              </button>
            ) : (
              <div className="space-y-4" data-aos="fade-in">
                <div className={`p-6 rounded-xl ${isCorrect ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'}`}>
                  <h3 className="font-bold text-lg mb-3">
                    {isCorrect ? '✓ Excellent Translation!' : '✗ Not Quite Right'}
                  </h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Possible Correct Answers:</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {challenge.correctAnswers.map((answer, index) => (
                        <li key={index} className="text-gray-800">"{answer}"</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-red-700 mb-2">❌ Common Mistake:</h4>
                    <p className="text-gray-800">"{challenge.wrongTranslation}"</p>
                  </div>

                  <p className="text-gray-800">{challenge.explanation}</p>
                </div>

                <div className="p-6 rounded-xl bg-blue-50 border-l-4 border-blue-500">
                  <h3 className="font-bold text-lg mb-2">🌍 Cultural Insight</h3>
                  <p className="text-gray-800">{challenge.culturalNote}</p>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full bg-yellow-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-yellow-600 transition transform hover:scale-105"
                >
                  {currentChallenge < challenges.length - 1 ? 'Next Challenge →' : 'See Results'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranslationChallenge;
