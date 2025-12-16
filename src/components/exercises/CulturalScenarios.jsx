import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AOS from 'aos';

const CulturalScenarios = () => {
  const { t } = useTranslation();
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 500 });
  }, []);

  const scenarios = [
    {
      id: 1,
      situation: "You're at a business meeting in the US, and there's an awkward silence after a presentation. What should you do?",
      image: "💼",
      options: [
        { id: 1, text: "Stay silent and wait for someone else to speak", correct: false },
        { id: 2, text: "Make small talk or a light joke to 'break the ice'", correct: true },
        { id: 3, text: "Immediately start discussing serious business topics", correct: false },
        { id: 4, text: "Leave the room to avoid the awkwardness", correct: false }
      ],
      explanation: "In American business culture, 'breaking the ice' with light conversation or humor is expected and helps ease tension. It shows social awareness and emotional intelligence.",
      culturalNote: "Small talk is an important social lubricant in Western business culture, unlike in some Asian cultures where silence is more acceptable."
    },
    {
      id: 2,
      situation: "Your American colleague gives you a 'thumbs up' across the room. How should you interpret this?",
      image: "👍",
      options: [
        { id: 1, text: "They're being rude or offensive", correct: false },
        { id: 2, text: "They approve or agree with something", correct: true },
        { id: 3, text: "They want you to come over immediately", correct: false },
        { id: 4, text: "It has no particular meaning", correct: false }
      ],
      explanation: "In Western cultures, a thumbs up is a positive gesture meaning approval, agreement, or 'well done'. However, this gesture can be offensive in some Middle Eastern countries.",
      culturalNote: "Always research local gestures when traveling - the same gesture can have completely different meanings in different cultures!"
    },
    {
      id: 3,
      situation: "Someone says 'That's cool!' when you show them your project. What do they mean?",
      image: "😎",
      options: [
        { id: 1, text: "The temperature is cold", correct: false },
        { id: 2, text: "They think it's interesting, impressive, or good", correct: true },
        { id: 3, text: "They're being sarcastic and don't like it", correct: false },
        { id: 4, text: "They need more information to decide", correct: false }
      ],
      explanation: "'Cool' is versatile slang that generally expresses approval, agreement, or that something is interesting/impressive. The tone of voice helps determine if it's sincere or sarcastic.",
      culturalNote: "Context and tone are crucial - 'That's cool' said flatly might be sarcastic, while said enthusiastically shows genuine interest."
    },
    {
      id: 4,
      situation: "Your boss emails: 'Please send that report ASAP.' What should you do?",
      image: "⏰",
      options: [
        { id: 1, text: "Send it whenever you have free time this week", correct: false },
        { id: 2, text: "Drop other tasks and prioritize this immediately", correct: true },
        { id: 3, text: "Ask for a specific deadline before starting", correct: false },
        { id: 4, text: "Ignore it until your regular work hours", correct: false }
      ],
      explanation: "ASAP (As Soon As Possible) indicates high urgency in English business communication. However, the level of urgency can vary by culture and context - in formal contexts, asking for a specific time might be more appropriate.",
      culturalNote: "While ASAP means urgent, communication styles vary: some cultures prefer direct urgency indicators, others use more indirect language."
    },
    {
      id: 5,
      situation: "At a networking event, someone asks 'How's the weather treating you?' What's happening?",
      image: "☁️",
      options: [
        { id: 1, text: "They're genuinely concerned about weather affecting you", correct: false },
        { id: 2, text: "They're making small talk to be friendly", correct: true },
        { id: 3, text: "They think you're a meteorologist", correct: false },
        { id: 4, text: "They want detailed weather information", correct: false }
      ],
      explanation: "Weather talk is classic 'small talk' - light, non-controversial conversation used to establish rapport. It's not about actual weather interest but social bonding.",
      culturalNote: "Small talk topics vary by culture. Weather is safe in most Western cultures, but other cultures might prefer family or food discussions."
    }
  ];

  const handleOptionSelect = (option) => {
    if (showFeedback) return;

    setSelectedOption(option);
    setShowFeedback(true);

    if (option.correct) {
      setScore(score + 20);
    }
  };

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentScenario(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setScore(0);
    setCompleted(false);
  };

  const scenario = scenarios[currentScenario];

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center" data-aos="zoom-in">
            <div className="text-6xl mb-4">
              {score >= 80 ? '🏆' : score >= 60 ? '🎉' : '📚'}
            </div>
            <h2 className="text-4xl font-bold text-darken mb-4">
              {score >= 80 ? 'Excellent!' : score >= 60 ? 'Good Job!' : 'Keep Learning!'}
            </h2>
            <p className="text-2xl text-gray-600 mb-6">
              Final Score: <span className="text-yellow-500 font-bold">{score}/100</span>
            </p>
            <p className="text-lg text-gray-600 mb-8">
              {score >= 80 && "You have excellent cultural awareness! You understand nuances well."}
              {score >= 60 && score < 80 && "You're on the right track! Keep practicing to improve."}
              {score < 60 && "Don't worry! Cultural communication takes practice. Review the scenarios again."}
            </p>
            <div className="space-y-3">
              <button
                onClick={resetQuiz}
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8" data-aos="fade-down">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-darken">🎭 Cultural Scenarios</h1>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-semibold text-darken">Score: </span>
              <span className="text-yellow-500 font-bold">{score}</span>
            </div>
          </div>
          <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-yellow-500 h-full transition-all duration-500"
              style={{ width: `${((currentScenario + 1) / scenarios.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-center mt-2 text-gray-600">
            Scenario {currentScenario + 1} of {scenarios.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8" data-aos="fade-up">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">{scenario.image}</div>
            <p className="text-xl text-gray-800 leading-relaxed">
              {scenario.situation}
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {scenario.options.map((option, index) => (
              <button
                key={option.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                onClick={() => handleOptionSelect(option)}
                disabled={showFeedback}
                className={`w-full p-4 rounded-xl text-left font-medium transition-all duration-300 ${
                  !showFeedback
                    ? 'bg-gray-50 hover:bg-blue-50 border-2 border-gray-300 hover:border-blue-500'
                    : selectedOption?.id === option.id
                    ? option.correct
                      ? 'bg-green-100 border-2 border-green-500 text-green-800'
                      : 'bg-red-100 border-2 border-red-500 text-red-800'
                    : option.correct
                    ? 'bg-green-50 border-2 border-green-400'
                    : 'bg-gray-100 border-2 border-gray-300 opacity-50'
                }`}
              >
                <span className="mr-3 text-lg">{String.fromCharCode(65 + index)}.</span>
                {option.text}
                {showFeedback && option.correct && <span className="float-right text-2xl">✓</span>}
                {showFeedback && selectedOption?.id === option.id && !option.correct && <span className="float-right text-2xl">✗</span>}
              </button>
            ))}
          </div>

          {showFeedback && (
            <div className="space-y-4" data-aos="fade-in">
              <div className={`p-6 rounded-xl ${selectedOption?.correct ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'}`}>
                <h3 className="font-bold text-lg mb-2">
                  {selectedOption?.correct ? '✓ Correct!' : '✗ Not quite right'}
                </h3>
                <p className="text-gray-800">{scenario.explanation}</p>
              </div>

              <div className="p-6 rounded-xl bg-blue-50 border-l-4 border-blue-500">
                <h3 className="font-bold text-lg mb-2">💡 Cultural Note</h3>
                <p className="text-gray-800">{scenario.culturalNote}</p>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-yellow-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-yellow-600 transition transform hover:scale-105"
              >
                {currentScenario < scenarios.length - 1 ? 'Next Scenario →' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CulturalScenarios;
