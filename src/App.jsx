
import { useState, useEffect } from 'react';
const languages = [
  { code: 'en', name: 'Inglês' },
  { code: 'es', name: 'Espanhol' },
  { code: 'fr', name: 'Francês' },
  { code: 'de', name: 'Alemão' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'ru', name: 'Russo' },
];

function App() {
  const [sourceLang, setSourceLang] = useState('pt');
  const [targetLang, setTargetLang] = useState('en');
  const [sourceText, setSourceText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [translatedText, setTranslatedText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {

    if (sourceText.trim() === '') {
      setTranslatedText('');
      setError('');
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();

    const delay = setTimeout(() => {
      handleTranslate(controller.signal);
    }, 700);

    return () => {
      clearTimeout(delay);
      controller.abort();
    };

  }, [sourceText, sourceLang, targetLang]);

  const handleTranslate = async (signal) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=${sourceLang}|${targetLang}`, { signal });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();

      if (!data.responseData?.translatedText) {
        throw new Error('Tradução não encontrada.');
      }

      setTranslatedText(data.responseData.translatedText);

    } catch (error) {
      if (error.name !== 'AbortError') {
        setError(`Erro ao traduzir: ${error.message}. Por favor, tente novamente.`);
      }
    } finally {
      if (!signal.aborted) {
        setIsLoading(false);
      }
    }
  }

  const SwapTranslate = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">

      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center">
          <h1 className="header-color text-2xl font-semibold">
            Google Tradutor Sagaz
          </h1>
        </div>
      </header>

      <main className="flex-grow flex items-start justify-center px-4 py-8">
        <div className="max-w-5xl w-full bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <select
              className="text-sm text-text-color bg-transparent border-none focus:outline-none cursor-pointer"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
            <button className="p-2 rounded-full hover:bg-gray-100 focus:outline-none" onClick={SwapTranslate}>
              <svg
                className="w-5 h-5 text-headerColor"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4-4m-4 4l4 4"
                />
              </svg>
            </button>
            <select
              className="text-sm text-text-color bg-transparent border-none focus:outline-none cursor-pointer"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4">
              <textarea
                value={sourceText}
                className="w-full h-40 text-lg text-textColor bg-transparent resize-none outline-none border-none"
                placeholder="Digite o texto aqui..."
                onChange={(e) => setSourceText(e.target.value)}
              ></textarea>
            </div>
            <div className="p-4 relative bg-secondary-background border-l border-gray-200">
              {isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500"></div>
                </div>
              ) : (
                <p className="text-lg text-textColor">{translatedText}</p>
              )}

            </div>
          </div>
          {error && (
            <div className="p-4 bg-red-100 border-t border-red-400 text-red-700">
              {error}
            </div>
          )}
        </div>

      </main>
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-5xl mx-auto px-4 py-3 text-sm text-headerColor">
          © {new Date().getFullYear()} Google Tradutor Sagaz. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  )
}

export default App
