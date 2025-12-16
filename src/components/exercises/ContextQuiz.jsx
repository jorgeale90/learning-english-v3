import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AOS from 'aos';

const ContextQuiz = () => {
  const { t } = useTranslation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 500 });
  }, []);

  const questions = [
    {
      id: 1,
      expression: "Cool",
      question: "In which context would 'Cool' be INAPPROPRIATE?",
      options: [
        {
          id: 1,
          text: "Friend: 'Want to grab pizza?' You: 'Cool!'",
          context: "Casual conversation with friends",
          correct: false
        },
        {
          id: 2,
          text: "Boss: 'Can you finish the report by Friday?' You: 'Cool!'",
          context: "Professional business setting",
          correct: true
        },
        {
          id: 3,
          text: "Classmate: 'Did you understand the homework?' You: 'Yeah, cool.'",
          context: "School/university setting",
          correct: false
        },
        {
          id: 4,
          text: "Sibling: 'I got tickets to the concert!' You: 'Cool!'",
          context: "Family conversation",
          correct: false
        }
      ],
      explanation: "'Cool' is slang and too informal for professional business communication. Use 'Certainly', 'Of course', or 'Yes, I can do that' instead.",
      culturalNote: "Formality levels are crucial in English. What's fine with friends can be disrespectful in professional settings."
    },
    {
      id: 2,
      expression: "ASAP",
      question: "When is using 'ASAP' most appropriate?",
      options: [
        {
          id: 1,
          text: "Email to CEO: 'Please review this ASAP'",
          context: "Upward communication to top executive",
          correct: false
        },
        {
          id: 2,
          text: "Team email: 'Need feedback on draft ASAP'",
          context: "Peer-to-peer urgent request",
          correct: true
        },
        {
          id: 3,
          text: "Customer: 'Deliver my package ASAP'",
          context: "Customer service interaction",
          correct: false
        },
        {
          id: 4,
          text: "Wedding invitation: 'RSVP ASAP'",
          context: "Formal social event",
          correct: false
        }
      ],
      explanation: "ASAP works well between peers in semi-formal contexts. For superiors, use 'at your earliest convenience'. For customers and formal events, provide specific deadlines.",
      culturalNote: "ASAP implies urgency but can seem demanding. Consider your relationship and power dynamics before using it."
    },
    {
      id: 3,
      expression: "Break the ice",
      question: "When should you try to 'break the ice'?",
      options: [
        {
          id: 1,
          text: "At a funeral service",
          context: "Solemn, grief-focused gathering",
          correct: false
        },
        {
          id: 2,
          text: "First day at a new job meeting team",
          context: "Professional introduction",
          correct: true
        },
        {
          id: 3,
          text: "During a moment of silence",
          context: "Intentional quiet reflection",
          correct: false
        },
        {
          id: 4,
          text: "When someone is crying",
          context: "Emotional moment",
          correct: false
        }
      ],
      explanation: "Break the ice when meeting new people in neutral or positive contexts. Don't interrupt solemn moments, grief, or intentional silence.",
      culturalNote: "Social timing is cultural. Americans value breaking awkward silence; some cultures value respectful silence more."
    },
    {
      id: 4,
      expression: "Ghosting",
      question: "In which situation is 'ghosting' most commonly referenced?",
      options: [
        {
          id: 1,
          text: "Discussing supernatural experiences",
          context: "Paranormal conversation",
          correct: false
        },
        {
          id: 2,
          text: "Talking about someone who stopped replying to messages",
          context: "Modern digital communication",
          correct: true
        },
        {
          id: 3,
          text: "Describing a pale complexion",
          context: "Physical appearance",
          correct: false
        },
        {
          id: 4,
          text: "Planning Halloween decorations",
          context: "Holiday preparation",
          correct: false
        }
      ],
      explanation: "'Ghosting' is modern slang for when someone suddenly cuts off all communication without explanation, common in dating and friendship contexts.",
      culturalNote: "Digital-age slang reflects new social phenomena. Ghosting describes behavior that existed before but now has a specific term."
    },
    {
      id: 5,
      expression: "Small talk",
      question: "Where is small talk LEAST expected or appropriate?",
      options: [
        {
          id: 1,
          text: "Elevator with colleagues",
          context: "Brief shared space",
          correct: false
        },
        {
          id: 2,
          text: "Waiting room at doctor's office",
          context: "Public waiting area",
          correct: false
        },
        {
          id: 3,
          text: "During a job interview Q&A",
          context: "Formal evaluation",
          correct: true
        },
        {
          id: 4,
          text: "Networking event reception",
          context: "Professional social mixing",
          correct: false
        }
      ],
      explanation: "During formal interview Q&A, stick to relevant questions. Small talk belongs in interview openings/closings, not during the actual evaluation portion.",
      culturalNote: "Even in small-talk-heavy cultures like the US, there are times for substantive conversation. Know when to shift gears."
    },
    {
      id: 6,
      expression: "Thumbs up gesture",
      question: "Where might a 'thumbs up' gesture be misunderstood or offensive?",
      options: [
        {
          id: 1,
          text: "Corporate office in New York",
          context: "American workplace",
          correct: false
        },
        {
          id: 2,
          text: "Business meeting in Iran",
          context: "Middle Eastern culture",
          correct: true
        },
        {
          id: 3,
          text: "Classroom in London",
          context: "British educational setting",
          correct: false
        },
        {
          id: 4,
          text: "Family dinner in Australia",
          context: "Australian home setting",
          correct: false
        }
      ],
      explanation: "Thumbs up is positive in Western cultures but can be offensive in some Middle Eastern countries like Iran, where it's equivalent to a rude gesture.",
      culturalNote: "Gestures are not universal! The same gesture can mean completely different things in different cultures. Research before traveling."
    }
  ];

  const handleAnswerSelect = (answer) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    setShowFeedback(true);

    if (answer.correct) {
      setScore(score + Math.round(100 / questions.length));
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setCompleted(false);
  };

  const question = questions[currentQuestion];

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center" data-aos="zoom-in">
            <div className="text-6xl mb-4">
              {score >= 75 ? '🎯' : score >= 50 ? '👍' : '🤔'}
            </div>
            <h2 className="text-4xl font-bold text-darken mb-4">
              {score >= 75 ? 'Context Master!' : score >= 50 ? 'Good Progress!' : 'Keep Learning!'}
            </h2>
            <p className="text-2xl text-gray-600 mb-6">
              Final Score: <span className="text-yellow-500 font-bold">{score}/100</span>
            </p>
            <p className="text-lg text-gray-600 mb-8">
              {score >= 75 && "Excellent! You have strong awareness of appropriate contexts for cultural expressions."}
              {score >= 50 && score < 75 && "You're getting there! Keep practicing context awareness."}
              {score < 50 && "Context matters! Review the scenarios to understand when expressions are appropriate."}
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8" data-aos="fade-down">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-darken">❓ Context Quiz</h1>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="font-semibold text-darken">Score: </span>
              <span className="text-yellow-500 font-bold">{score}</span>
            </div>
          </div>
          <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-orange-500 h-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-center mt-2 text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8" data-aos="fade-up">
          <div className="mb-6">
            <div className="bg-gradient-to-r from-orange-400 to-red-400 text-white px-6 py-3 rounded-xl inline-block">
              <span className="text-xl font-bold">{question.expression}</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-darken mb-8">
            {question.question}
          </h2>

          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => (
              <button
                key={option.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                onClick={() => handleAnswerSelect(option)}
                disabled={showFeedback}
                className={`w-full text-left transition-all duration-300 ${
                  !showFeedback
                    ? 'bg-gray-50 hover:bg-orange-50 border-2 border-gray-300 hover:border-orange-500'
                    : selectedAnswer?.id === option.id
                    ? option.correct
                      ? 'bg-green-100 border-2 border-green-500'
                      : 'bg-red-100 border-2 border-red-500'
                    : option.correct
                    ? 'bg-green-50 border-2 border-green-400'
                    : 'bg-gray-100 border-2 border-gray-300 opacity-50'
                } rounded-xl p-4`}
              >
                <p className="font-medium text-gray-800 mb-2">{option.text}</p>
                <p className="text-sm text-gray-600 italic">{option.context}</p>
                {showFeedback && option.correct && <span className="float-right text-2xl">✓</span>}
                {showFeedback && selectedAnswer?.id === option.id && !option.correct && <span className="float-right text-2xl">✗</span>}
              </button>
            ))}
          </div>

          {showFeedback && (
            <div className="space-y-4" data-aos="fade-in">
              <div className={`p-6 rounded-xl ${selectedAnswer?.correct ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'}`}>
                <h3 className="font-bold text-lg mb-2">
                  {selectedAnswer?.correct ? '✓ Correct!' : '✗ Not quite right'}
                </h3>
                <p className="text-gray-800 mb-4">{question.explanation}</p>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm text-gray-600"><strong>Correct answer context:</strong></p>
                  <p className="text-gray-800">{question.options.find(o => o.correct).context}</p>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-blue-50 border-l-4 border-blue-500">
                <h3 className="font-bold text-lg mb-2">🌍 Cultural Context</h3>
                <p className="text-gray-800">{question.culturalNote}</p>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-yellow-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-yellow-600 transition transform hover:scale-105"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question →' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContextQuiz;
