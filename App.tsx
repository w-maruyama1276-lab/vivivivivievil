
import React, { useState } from 'react';
import { Tab, Creature } from './types';
import Home from './components/Home';
import Encyclopedia from './components/Encyclopedia';
import Ebinator from './components/Ebinator';
import BottomNav from './components/BottomNav';
import { ShrimpIcon } from './components/icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);
  const [initialCreatureId, setInitialCreatureId] = useState<number | null>(null);

  const handleShowInEncyclopedia = (creatureId: number) => {
    setInitialCreatureId(creatureId);
    setActiveTab(Tab.Encyclopedia);
  };

  const handleEncyclopediaModalClose = () => {
    setInitialCreatureId(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Home:
        return <Home />;
      case Tab.Encyclopedia:
        return <Encyclopedia initialCreatureId={initialCreatureId} onModalClose={handleEncyclopediaModalClose} />;
      case Tab.Ebinator:
        return <Ebinator onShowInEncyclopedia={handleShowInEncyclopedia} />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-200 flex flex-col max-w-2xl mx-auto shadow-2xl">
      <header className="bg-[#007BFF] p-3 text-white flex items-center justify-center gap-2 shadow-lg z-20">
        <ShrimpIcon className="w-8 h-8 text-[#FFD700]" />
        <h1 className="text-xl font-display text-center">ビビビビ！えび図鑑</h1>
      </header>

      <main className="flex-1 overflow-hidden">
        {renderContent()}
      </main>

      <footer className="z-20">
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </footer>
    </div>
  );
};

export default App;
