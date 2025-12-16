import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AOS from 'aos';

const PracticePerfect = () => {
  const { t } = useTranslation();
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 500 });
  }, []);

  const sections = [
    {
      id: 'matching',
      title: '🎯 Quick Matching',
      type: 'matching',
      pairs: [
        { term: 'Break the ice', match: 'start_conversation' },
        { term: 'Piece of cake', match: 'very_easy' },
        { term: 'Cool', match: 'good_acceptable' }
      ],
      options: [
        { id: 'start_conversation', text: 'Start a conversation' },
        { id: 'very_easy', text: 'Very easy' },
        { id: 'good_acceptable', text: 'Good/Acceptable' }
      ]
    },
    {
      id: 'multiple_choice',
      title: '❓ Multiple Choice',
      type: 'multiple_choice',
      questions: [
        {
          question: 'Your boss sends an email marked "ASAP". What should you do?',
          options: [
            'Handle it when convenient this week',
            'Prioritize it immediately',
            'Wait for a specific deadline',
            'Ignore until reminded'
          ],
          correct: 1
        },
        {
          question: 'Which is true about "small talk" in American culture?',
          options: [
            'It\'s considered waste of time',
            'It\'s an important social skill',
            'It\'s only for close friends',
            'It should be avoided in professional settings'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'true_false',
      title: '✓✗ True or False',
      type: 'true_false',
      statements: [
        {
          statement: 'A "thumbs up" gesture is universally positive across all cultures',
          correct: false,
          explanation: 'False. While positive in Western cultures, it can be offensive in some Middle Eastern countries.'
        },
        {
          statement: 'Saying someone is "cool" always means their temperature is low',
          correct: false,
          explanation: 'False. "Cool" is commonly used as slang meaning good, acceptable, or fashionable.'
        },
        {
          statement: '"Ghosting" refers to cutting off communication without explanation',
          correct: true,
          explanation: 'True. This modern term describes suddenly stopping all contact with someone.'
        }
      ]
    },
    {
      id: 'fill_blank',
      title: '📝 Fill in the Blank',
      type: 'fill_blank',
      sentences: [
        {
          sentence: 'To initiate conversation in an awkward situation, you need to _____ the ice.',
          answer: 'break',
          hint: 'Think about starting something new'
        },
        {
          sentence: 'When something is very easy, you might say it\'s a piece of _____.',
          answer: 'cake',
          hint: 'A sweet dessert'
        },
        {
          sentence: 'ASAP stands for "As _____ As Possible".',
          answer: 'soon',
          hint: 'Related to time/quickness'
        }
      ]
    },
    {
      id: 'scenario',
      title: '🎭 Real Scenario',
      type: 'scenario',
      scenario: {
        context: 'You\'re at a networking event. Someone approaches and says: "Hi! Crazy weather we\'re having, right?"',
        question: 'What is this person trying to do?',
        options: [
          'Give you a weather forecast',
          'Make small talk to start a friendly conversation',
          'Complain about the weather seriously',
          'Test your meteorology knowledge'
        ],
        correct: 1,
        followUp: 'What would be the BEST response?',
        followUpOptions: [
          '"I don\'t really care about weather"',
          '"Yeah! By the way, I\'m [Your Name]. What brings you here?"',
          'Give a detailed weather analysis',
          'Walk away without responding'
        ],
        followUpCorrect: 1
      }
    }
  ];

  const handleAnswer = (sectionId, questionId, answer) => {
    setAnswers({
      ...answers,
      [`${sectionId}_${questionId}`]: answer
    });
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      calculateScore();
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let totalScore = 0;
    let maxScore = 0;

    sections.forEach(section => {
      if (section.type === 'matching') {
        maxScore += section.pairs.length * 10;
        section.pairs.forEach((pair, index) => {
          if (answers[`${section.id}_${index}`] === pair.match) {
            totalScore += 10;
          }
        });
      } else if (section.type === 'multiple_choice') {
        maxScore += section.questions.length * 10;
        section.questions.forEach((q, index) => {
          if (answers[`${section.id}_${index}`] === q.correct) {
            totalScore += 10;
          }
        });
      } else if (section.type === 'true_false') {
        maxScore += section.statements.length * 10;
        section.statements.forEach((s, index) => {
          if (answers[`${section.id}_${index}`] === s.correct) {
            totalScore += 10;
          }
        });
      } else if (section.type === 'fill_blank') {
        maxScore += section.sentences.length * 10;
        section.sentences.forEach((s, index) => {
          const userAnswer = (answers[`${section.id}_${index}`] || '').toLowerCase().trim();
          if (userAnswer === s.answer.toLowerCase()) {
            totalScore += 10;
          }
        });
      } else if (section.type === 'scenario') {
        maxScore += 20;
        if (answers[`${section.id}_main`] === section.scenario.correct) {
          totalScore += 10;
        }
        if (answers[`${section.id}_followup`] === section.scenario.followUpCorrect) {
          totalScore += 10;
        }
      }
    });

    setScore(Math.round((totalScore / maxScore) * 100));
  };

  const resetPractice = () => {
    setCurrentSection(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const section = sections[currentSection];

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-white rounded-2xl p-8 shadow-2xl" data-aos="zoom-in">
            <div className="text-center mb-8">
              <div className="text-7xl mb-4">
                {score >= 80 ? '🏆' : score >= 60 ? '⭐' : '📚'}
              </div>
              <h2 className="text-4xl font-bold text-darken mb-4">
                {score >= 80 && 'Outstanding Performance!'}
                {score >= 60 && score < 80 && 'Great Job!'}
                {score < 60 && 'Good Effort!'}
              </h2>
              <div className="text-6xl font-bold text-yellow-500 mb-4">{score}%</div>
              <p className="text-xl text-gray-600">
                {score >= 80 && 'You have mastered cultural communication! Your understanding of context, idioms, and cultural nuances is excellent.'}
                {score >= 60 && score < 80 && 'You have a solid foundation! Keep practicing to master all aspects of cultural communication.'}
                {score < 60 && 'Keep learning! Cultural communication takes time. Review the glossary and try the exercises again.'}
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-xl text-darken mb-4">Performance Breakdown:</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>🎯 Matching Skills</span>
                  <div className="w-48 bg-gray-200 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>❓ Comprehension</span>
                  <div className="w-48 bg-gray-200 rounded-full h-3">
                    <div className="bg-blue-500 h-3 rounded-full" style={{width: `${score}%`}}></div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>🎭 Context Awareness</span>
                  <div className="w-48 bg-gray-200 rounded-full h-3">
                    <div className="bg-purple-500 h-3 rounded-full" style={{width: `${Math.min(score + 10, 100)}%`}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center">
                <div className="text-3xl mb-2">💪</div>
                <h4 className="font-bold text-darken mb-2">Strengths</h4>
                <p className="text-gray-600 text-sm">
                  {score >= 80 && 'All areas! You excel at cultural communication.'}
                  {score >= 60 && score < 80 && 'Good foundation in most concepts.'}
                  {score < 60 && 'You\'re trying! That\'s the first step.'}
                </p>
              </div>
              <div className="bg-blue-50 border-2 border-blue-500 rounded-xl p-6 text-center">
                <div className="text-3xl mb-2">📈</div>
                <h4 className="font-bold text-darken mb-2">Next Steps</h4>
                <p className="text-gray-600 text-sm">
                  Practice more scenarios and explore the glossary for deeper understanding.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={resetPractice}
                className="w-full bg-yellow-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-yellow-600 transition transform hover:scale-105"
              >
                Practice Again
              </button>
              <a
                href="#glossary"
                className="block w-full bg-blue-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-blue-600 transition text-center"
              >
                Review Glossary
              </a>
              <a
                href="#exercises"
                className="block w-full bg-gray-200 text-darken py-4 px-6 rounded-full font-bold text-lg hover:bg-gray-300 transition text-center"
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8" data-aos="fade-down">
          <h1 className="text-4xl font-bold text-darken text-center mb-4">
            ⭐ Practice Makes Perfect
          </h1>
          <p className="text-center text-gray-600 text-lg mb-6">
            Comprehensive practice covering all aspects of cultural communication
          </p>
          <div className="bg-gray-200 h-4 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-500"
              style={{ width: `${((currentSection + 1) / sections.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-center mt-2 text-gray-600">
            Section {currentSection + 1} of {sections.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-darken mb-8 text-center">{section.title}</h2>

          {section.type === 'matching' && (
            <div className="space-y-6">
              <p className="text-gray-600 text-center mb-6">Match each term with its meaning:</p>
              {section.pairs.map((pair, index) => (
                <div key={index} className="border-2 border-gray-200 rounded-xl p-4">
                  <p className="font-bold text-lg mb-3">{pair.term}</p>
                  <select
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                    value={answers[`${section.id}_${index}`] || ''}
                    onChange={(e) => handleAnswer(section.id, index, e.target.value)}
                  >
                    <option value="">Select a meaning...</option>
                    {section.options.map((option) => (
                      <option key={option.id} value={option.id}>{option.text}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}

          {section.type === 'multiple_choice' && (
            <div className="space-y-8">
              {section.questions.map((q, qIndex) => (
                <div key={qIndex} className="border-2 border-gray-200 rounded-xl p-6">
                  <p className="font-bold text-lg mb-4">{q.question}</p>
                  <div className="space-y-3">
                    {q.options.map((option, oIndex) => (
                      <label key={oIndex} className="flex items-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-blue-50 transition">
                        <input
                          type="radio"
                          name={`${section.id}_${qIndex}`}
                          value={oIndex}
                          checked={answers[`${section.id}_${qIndex}`] === oIndex}
                          onChange={() => handleAnswer(section.id, qIndex, oIndex)}
                          className="mr-3"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {section.type === 'true_false' && (
            <div className="space-y-6">
              {section.statements.map((statement, index) => (
                <div key={index} className="border-2 border-gray-200 rounded-xl p-6">
                  <p className="font-medium text-lg mb-4">{statement.statement}</p>
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleAnswer(section.id, index, true)}
                      className={`flex-1 py-3 px-6 rounded-lg font-bold transition ${
                        answers[`${section.id}_${index}`] === true
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 hover:bg-green-100'
                      }`}
                    >
                      ✓ True
                    </button>
                    <button
                      onClick={() => handleAnswer(section.id, index, false)}
                      className={`flex-1 py-3 px-6 rounded-lg font-bold transition ${
                        answers[`${section.id}_${index}`] === false
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-200 hover:bg-red-100'
                      }`}
                    >
                      ✗ False
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {section.type === 'fill_blank' && (
            <div className="space-y-6">
              {section.sentences.map((sentence, index) => (
                <div key={index} className="border-2 border-gray-200 rounded-xl p-6">
                  <p className="font-medium text-lg mb-4">{sentence.sentence}</p>
                  <input
                    type="text"
                    placeholder="Type your answer..."
                    value={answers[`${section.id}_${index}`] || ''}
                    onChange={(e) => handleAnswer(section.id, index, e.target.value)}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                  />
                  <p className="text-sm text-gray-500 mt-2">💡 Hint: {sentence.hint}</p>
                </div>
              ))}
            </div>
          )}

          {section.type === 'scenario' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
                <p className="text-lg font-medium">{section.scenario.context}</p>
              </div>

              <div className="border-2 border-gray-200 rounded-xl p-6">
                <p className="font-bold text-lg mb-4">{section.scenario.question}</p>
                <div className="space-y-3">
                  {section.scenario.options.map((option, index) => (
                    <label key={index} className="flex items-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-blue-50 transition">
                      <input
                        type="radio"
                        name={`${section.id}_main`}
                        value={index}
                        checked={answers[`${section.id}_main`] === index}
                        onChange={() => handleAnswer(section.id, 'main', index)}
                        className="mr-3"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {answers[`${section.id}_main`] !== undefined && (
                <div className="border-2 border-green-200 rounded-xl p-6 bg-green-50" data-aos="fade-in">
                  <p className="font-bold text-lg mb-4">{section.scenario.followUp}</p>
                  <div className="space-y-3">
                    {section.scenario.followUpOptions.map((option, index) => (
                      <label key={index} className="flex items-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-green-100 transition bg-white">
                        <input
                          type="radio"
                          name={`${section.id}_followup`}
                          value={index}
                          checked={answers[`${section.id}_followup`] === index}
                          onChange={() => handleAnswer(section.id, 'followup', index)}
                          className="mr-3"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleNext}
            className="w-full mt-8 bg-yellow-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-yellow-600 transition transform hover:scale-105"
          >
            {currentSection < sections.length - 1 ? 'Next Section →' : 'Complete Practice'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PracticePerfect;
