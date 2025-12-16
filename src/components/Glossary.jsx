import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AOS from 'aos';

const Glossary = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTerm, setSelectedTerm] = useState(null);

  useEffect(() => {
    AOS.refresh();
  }, []);

  const terms = t('glossary.terms', { returnObjects: true });
  const categories = t('glossary.categories', { returnObjects: true });

  const filteredTerms = Object.entries(terms).filter(([key, term]) => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         term.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category) => {
    const colors = {
      idioms: 'bg-blue-100 text-blue-800',
      slang: 'bg-purple-100 text-purple-800',
      customs: 'bg-green-100 text-green-800',
      gestures: 'bg-yellow-100 text-yellow-800',
      humor: 'bg-pink-100 text-pink-800',
      formality: 'bg-indigo-100 text-indigo-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      idioms: '💭',
      slang: '🗣️',
      customs: '🌍',
      gestures: '👋',
      humor: '😄',
      formality: '👔'
    };
    return icons[category] || '📝';
  };

  return (
    <div id="glossary" className="container px-4 lg:px-8 mx-auto max-w-screen-xl text-gray-700 py-20">
      <div data-aos="fade-up" className="text-center mb-12">
        <h1 className="font-bold text-darken text-4xl mb-4">
          {t('glossary.title')}
        </h1>
        <p className="text-xl text-gray-600 mb-2">{t('glossary.subtitle')}</p>
        <p className="text-gray-500 max-w-3xl mx-auto">{t('glossary.description')}</p>
      </div>

      <div data-aos="fade-up" data-aos-delay="200" className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder={t('glossary.searchPlaceholder')}
            className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="w-5 h-5 absolute left-3 top-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full font-medium transition ${
              selectedCategory === 'all' ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t('glossary.all')}
          </button>
          {Object.entries(categories).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === key ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {getCategoryIcon(key)} {value}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTerms.map(([key, term]) => (
          <div
            key={key}
            data-aos="zoom-in"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelectedTerm(term)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(term.category)}`}>
                {getCategoryIcon(term.category)} {categories[term.category]}
              </span>
            </div>
            <h3 className="text-xl font-bold text-darken mb-2">{term.term}</h3>
            <p className="text-gray-600 mb-3 line-clamp-2">{term.meaning}</p>
            <button className="text-yellow-500 font-semibold text-sm hover:underline">
              Learn More →
            </button>
          </div>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">No terms found matching your search.</p>
        </div>
      )}

      {selectedTerm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedTerm(null)}>
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-3xl font-bold text-darken">{selectedTerm.term}</h2>
              <button onClick={() => setSelectedTerm(null)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${getCategoryColor(selectedTerm.category)}`}>
              {getCategoryIcon(selectedTerm.category)} {categories[selectedTerm.category]}
            </span>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-darken mb-2">Meaning:</h3>
                <p className="text-gray-700">{selectedTerm.meaning}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-darken mb-2">Example:</h3>
                <p className="text-gray-700 italic bg-gray-50 p-3 rounded-lg">"{selectedTerm.example}"</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-darken mb-2">Cultural Context:</h3>
                <p className="text-gray-700">{selectedTerm.culturalContext}</p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                <h3 className="font-semibold text-lg text-darken mb-2">⚠️ Common Mistake:</h3>
                <p className="text-gray-700">{selectedTerm.commonMistake}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Glossary;
