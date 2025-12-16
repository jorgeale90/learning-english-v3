import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';

const Exercises = () => {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.refresh();
  }, []);

  const exercises = [
    {
      icon: '🎯',
      type: 'matching',
      color: 'bg-blue-500',
      description: 'Match idioms with their meanings and cultural contexts',
      link: '/exercise/matching'
    },
    {
      icon: '🎭',
      type: 'scenarios',
      color: 'bg-purple-500',
      description: 'Navigate real-world cultural communication scenarios',
      link: '/exercise/scenarios'
    },
    {
      icon: '🔄',
      type: 'translation',
      color: 'bg-green-500',
      description: 'Translate expressions considering cultural nuances',
      link: '/exercise/translation'
    },
    {
      icon: '❓',
      type: 'context',
      color: 'bg-orange-500',
      description: 'Identify appropriate contexts for colloquial terms',
      link: '/exercise/context'
    }
  ];

  return (
    <div id="exercises" className="bg-gray-50 py-20">
      <div className="container px-4 lg:px-8 mx-auto max-w-screen-xl">
        <div data-aos="fade-up" className="text-center mb-12">
          <h1 className="font-bold text-darken text-4xl mb-4">
            {t('exercises.title')}
          </h1>
          <p className="text-xl text-gray-600 mb-2">{t('exercises.subtitle')}</p>
          <p className="text-gray-500 max-w-3xl mx-auto">{t('exercises.description')}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {exercises.map((exercise, index) => (
            <div
              key={exercise.type}
              data-aos="flip-left"
              data-aos-delay={index * 100}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`${exercise.color} w-16 h-16 rounded-full flex items-center justify-center text-4xl mb-4 mx-auto`}>
                {exercise.icon}
              </div>
              <h3 className="text-xl font-bold text-darken text-center mb-3">
                {t(`exercises.types.${exercise.type}`)}
              </h3>
              <p className="text-gray-600 text-center mb-4">
                {exercise.description}
              </p>
              <Link to={exercise.link} className="block w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 text-center">
                {t('exercises.start')}
              </Link>
            </div>
          ))}
        </div>

        <div data-aos="zoom-in" className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-darken mb-4">
                Practice Makes Perfect
              </h2>
              <p className="text-gray-600 mb-6">
                Our interactive exercises are designed to help you understand not just the words, but the cultural context behind them. Each exercise provides immediate feedback and detailed explanations.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Real-world scenarios</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Instant feedback</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Cultural insights</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Progress tracking</span>
                </li>
              </ul>
              <Link to="/exercise/practice" className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded-full transition duration-300 transform hover:scale-105">
                {t('exercises.viewAll')}
              </Link>
            </div>
            <div className="md:w-1/2">
              <div className="relative">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 transform rotate-3">
                  <div className="bg-white rounded-xl p-6 transform -rotate-3">
                    <h3 className="text-xl font-bold text-darken mb-3">Sample Exercise</h3>
                    <p className="text-gray-600 mb-4">What does "break the ice" mean?</p>
                    <div className="space-y-2">
                      <button className="w-full text-left p-3 rounded-lg bg-gray-100 hover:bg-yellow-100 transition">
                        A) To break frozen water
                      </button>
                      <button className="w-full text-left p-3 rounded-lg bg-green-100 border-2 border-green-500">
                        B) To start a conversation ✓
                      </button>
                      <button className="w-full text-left p-3 rounded-lg bg-gray-100 hover:bg-yellow-100 transition">
                        C) To break something cold
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exercises;
