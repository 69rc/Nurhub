import { useState } from 'react';
import { getAllSurahNames } from '../data/surahMetadata';

interface SurahSelectorProps {
  currentSurah: number;
  onSurahChange: (surahNumber: number) => void;
  onClose: () => void;
}

export function SurahSelector({ currentSurah, onSurahChange, onClose }: SurahSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const surahs = getAllSurahNames();

  const filteredSurahs = surahs.filter(surah => 
    surah.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    surah.arabicName.includes(searchTerm) ||
    surah.number.toString().includes(searchTerm)
  );

  const handleSurahSelect = (surahNumber: number) => {
    onSurahChange(surahNumber);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Select Surah</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b dark:border-gray-700">
          <input
            type="text"
            placeholder="Search surahs by name or number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        {/* Surah List */}
        <div className="overflow-y-auto max-h-96">
          {filteredSurahs.map((surah) => (
            <div
              key={surah.number}
              onClick={() => handleSurahSelect(surah.number)}
              className={`p-4 border-b dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                currentSurah === surah.number ? 'bg-emerald-50 dark:bg-emerald-900/30' : ''
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center font-semibold text-sm">
                    {surah.number}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {surah.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {surah.englishName} • {surah.numberOfAyahs} ayahs • {surah.revelationType}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-arabic text-emerald-700 dark:text-emerald-300">
                    {surah.arabicName}
                  </div>
                  {currentSurah === surah.number && (
                    <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                      Currently Reading
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSurahs.length === 0 && (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            <div className="text-4xl mb-2">🔍</div>
            <p>No surahs found</p>
            <p className="text-sm mt-1">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
