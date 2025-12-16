
import React, { useState, useMemo, useEffect } from 'react';
import type { Creature } from '../types';
import { CREATURES_DATA } from '../constants';

// --- Helper Components ---

const ShrimpnessBar: React.FC<{ value: number }> = ({ value }) => (
  <div className="w-full bg-gray-200 rounded-full h-4">
    <div
      className="bg-gradient-to-r from-pink-400 to-amber-400 h-4 rounded-full text-right"
      style={{ width: `${value}%` }}
    >
      <span className="text-xs font-bold text-white pr-2">{value}%</span>
    </div>
  </div>
);

const CreatureCard: React.FC<{ creature: Creature, onClick: () => void }> = ({ creature, onClick }) => (
  <div onClick={onClick} className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300">
    <img className="w-full h-32 object-cover" src={creature.image} alt={creature.name} />
    <div className="p-4">
      <h3 className="font-bold text-lg text-gray-800">{creature.name}</h3>
    </div>
  </div>
);

const DetailModal: React.FC<{ creature: Creature, onClose: () => void }> = ({ creature, onClose }) => (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={onClose}>
    <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
      <div className="relative">
        <img className="w-full h-56 object-cover rounded-t-2xl" src={creature.image} alt={creature.name} />
        <button onClick={onClose} className="absolute top-3 right-3 bg-white/70 rounded-full p-1 text-gray-800 hover:bg-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <div className="p-6">
        <h2 className="text-3xl font-bold text-[#007BFF]">{creature.name}</h2>
        <p className="text-sm text-gray-500 italic mb-4">{creature.scientificName}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {creature.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-yellow-200 text-yellow-800 text-sm font-semibold rounded-full">#{tag}</span>
          ))}
        </div>

        <div className="space-y-4 text-gray-700">
          <p>{creature.description}</p>
          <div>
            <h4 className="font-bold mb-1">味の特徴</h4>
            <p>{creature.taste}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-bold">レア度</h4>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-6 h-6 ${i < creature.rarity ? 'text-[#FFD700]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-1">エビ度</h4>
              <ShrimpnessBar value={creature.shrimpness} />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main Component ---
interface EncyclopediaProps {
  initialCreatureId: number | null;
  onModalClose: () => void;
}


const Encyclopedia: React.FC<EncyclopediaProps> = ({ initialCreatureId, onModalClose }) => {
  const [selectedCreature, setSelectedCreature] = useState<Creature | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    if (initialCreatureId) {
      const creature = CREATURES_DATA.find(c => c.id === initialCreatureId);
      if (creature) {
        setSelectedCreature(creature);
      }
    }
  }, [initialCreatureId]);

  const handleModalClose = () => {
    setSelectedCreature(null);
    onModalClose();
  }

  const allTags = useMemo(() => [...new Set(CREATURES_DATA.flatMap(c => c.tags))], []);
  const allColors = useMemo(() => [...new Set(CREATURES_DATA.map(c => c.color))], []);
  
  const filteredCreatures = useMemo(() => {
    return CREATURES_DATA.filter(creature => {
      const tagMatch = activeTag ? creature.tags.includes(activeTag) : true;
      const colorMatch = activeColor ? creature.color === activeColor : true;
      return tagMatch && colorMatch;
    });
  }, [activeTag, activeColor]);

  const isFilterActive = activeTag || activeColor;

  const handleFilterReset = () => {
    setActiveTag(null);
    setActiveColor(null);
  };
  
  return (
    <div className="w-full h-full bg-gray-100 overflow-y-auto">
      <div className="p-4 sticky top-0 bg-gray-100 z-10 shadow-sm">
        <div className="flex justify-between items-center">
            <h2 className="text-3xl font-display text-[#007BFF]">エビ図鑑</h2>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-1 px-4 py-2 bg-white rounded-lg shadow-sm text-gray-700 font-semibold hover:bg-gray-50 transition-colors relative"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
              フィルター
              {isFilterActive && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
                  </span>
              )}
            </button>
        </div>

        {/* Collapsible Filter Section */}
        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isFilterOpen ? 'max-h-96 pt-4' : 'max-h-0'}`}>
          <div className="space-y-3 p-4 bg-white/50 rounded-lg">
            <div>
              <h3 className="font-bold text-sm text-gray-600 mb-2">タグで絞り込み</h3>
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button key={tag} onClick={() => setActiveTag(tag === activeTag ? null : tag)} className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${activeTag === tag ? 'bg-[#FFD700] text-yellow-900 shadow-inner' : 'bg-white text-gray-700 hover:bg-yellow-100'}`}>#{tag}</button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-600 mb-2">色で絞り込み</h3>
              <div className="flex flex-wrap gap-2">
                {allColors.map(color => (
                  <button key={color} onClick={() => setActiveColor(color === activeColor ? null : color)} className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${activeColor === color ? 'bg-[#FFD700] text-yellow-900 shadow-inner' : 'bg-white text-gray-700 hover:bg-yellow-100'}`}>{color}</button>
                ))}
              </div>
            </div>
            {isFilterActive && (
              <button onClick={handleFilterReset} className="text-sm text-blue-600 hover:underline pt-2">フィルターをリセット</button>
            )}
          </div>
        </div>
      </div>
      
      <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredCreatures.map(creature => (
          <CreatureCard key={creature.id} creature={creature} onClick={() => setSelectedCreature(creature)} />
        ))}
      </div>

      {selectedCreature && (
        <DetailModal creature={selectedCreature} onClose={handleModalClose} />
      )}
    </div>
  );
};

export default Encyclopedia;