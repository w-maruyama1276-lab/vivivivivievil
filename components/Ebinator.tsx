import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { ChatMessage, EbinatorAnswer, Creature } from '../types';
import { CREATURES_DATA } from '../constants';

const EbinatorIcon: React.FC = () => (
    <div className="w-12 h-12 rounded-full bg-[#FFD700] flex items-center justify-center shadow-md border-2 border-yellow-300">
      <div className="text-2xl transform -scale-x-100 -rotate-12">🍤</div>
    </div>
);

const ThinkingBubble: React.FC = () => (
  <div className="flex items-end gap-2 self-start chat-bubble-animation">
    <EbinatorIcon />
    <div className="rounded-2xl px-4 py-2 bg-white rounded-bl-none">
      <div className="flex items-center justify-center gap-1 h-6">
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
      </div>
    </div>
  </div>
)

const ResultCard: React.FC<{ creature: Creature, onShowInEncyclopedia: (id: number) => void }> = ({ creature, onShowInEncyclopedia }) => (
    <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center gap-3">
        <img src={creature.image} alt={creature.name} className="w-full h-40 object-cover rounded-md" />
        <h3 className="text-2xl font-bold text-gray-800">{creature.name}</h3>
        <p className="text-sm text-center text-gray-600">{creature.description.substring(0, 100)}...</p>
        <button 
            onClick={() => onShowInEncyclopedia(creature.id)}
            className="w-full bg-[#007BFF] text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
        >
            図鑑で詳しく見る
        </button>
    </div>
);


const ChatBubble: React.FC<{ message: ChatMessage, onShowInEncyclopedia: (id: number) => void }> = ({ message, onShowInEncyclopedia }) => {
  const isEbinator = message.sender === 'ebinator';
  
  if (message.isThinking) {
    return <ThinkingBubble />;
  }
  
  return (
    <div className={`flex items-end gap-2 max-w-[85%] chat-bubble-animation ${isEbinator ? 'self-start' : 'self-end'}`}>
      {isEbinator && <EbinatorIcon />}
      <div className={`rounded-2xl px-4 py-2 ${isEbinator ? 'bg-white text-gray-800 rounded-bl-none' : 'bg-[#FFD700] text-gray-900 rounded-br-none'}`}>
        {message.text && <p className="text-base">{message.text}</p>}
        {message.resultCreature && <ResultCard creature={message.resultCreature} onShowInEncyclopedia={onShowInEncyclopedia} />}
      </div>
    </div>
  );
};


const getRandomItem = <T,>(arr: T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};

interface EbinatorProps {
  onShowInEncyclopedia: (id: number) => void;
}


const Ebinator: React.FC<EbinatorProps> = ({ onShowInEncyclopedia }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [candidates, setCandidates] = useState<Creature[]>(CREATURES_DATA);
  const [askedQuestions, setAskedQuestions] = useState<string[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Find the best question to ask to split the candidates
  const findNextBestQuestion = useCallback((currentCandidates: Creature[], alreadyAsked: string[]): string | null => {
    if (currentCandidates.length <= 1) return null;

    const tagCounts: Record<string, number> = {};
    currentCandidates.forEach(creature => {
      creature.tags.forEach(tag => {
        if (!alreadyAsked.includes(tag)) {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        }
      });
    });

    let bestTag: string | null = null;
    let minDifference = Infinity;

    for (const tag in tagCounts) {
      const count = tagCounts[tag];
      const difference = Math.abs(currentCandidates.length / 2 - count);
      if (difference < minDifference) {
        minDifference = difference;
        bestTag = tag;
      }
    }
    return bestTag;
  }, []);
  
  const startGame = useCallback(() => {
    const initialCandidates = CREATURES_DATA;
    const firstQuestion = findNextBestQuestion(initialCandidates, []);
    
    setMessages([{ id: Date.now(), sender: 'ebinator', text: 'ほう、ワガハイに見つけてほしい生き物がおるのかぎゃ。いくつかの質問に答えるのだフライ！' }]);
    
    if (firstQuestion) {
        setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now()+1, sender: 'ebinator', text: `そいつは…「${firstQuestion}」という特徴を持つかね？` }]);
            setCurrentQuestion(firstQuestion);
        }, 1000);
    }
    setCandidates(initialCandidates);
    setAskedQuestions(firstQuestion ? [firstQuestion] : []);
    setIsFinished(false);
    setIsThinking(false);
  }, [findNextBestQuestion]);
  
  useEffect(() => {
    startGame();
  }, [startGame]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAnswer = (answer: EbinatorAnswer) => {
    if (isFinished || isThinking || !currentQuestion) return;

    const answerText = { yes: 'はい', no: 'いいえ', unknown: 'わからない' }[answer];
    const userMessage: ChatMessage = { id: Date.now(), sender: 'user', text: answerText };
    setMessages(prev => [...prev, userMessage, {id: Date.now()+1, sender: 'ebinator', isThinking: true}]);
    setIsThinking(true);

    setTimeout(() => {
      let nextCandidates = [...candidates];
      if (answer !== 'unknown') {
        nextCandidates = candidates.filter(c => 
          answer === 'yes' ? c.tags.includes(currentQuestion) : !c.tags.includes(currentQuestion)
        );
      }
      
      setCandidates(nextCandidates);
      
      if (nextCandidates.length === 1) {
        const finalCreature = nextCandidates[0];
        const successMessages = [
            `キミが見ているのは…ズバリ『${finalCreature.name}』だぎゃ！ ワガハイの目に狂いはないフライ！`,
            `ほう…それは『${finalCreature.name}』に違いないぎゃ。ワガハイは揚げ物だが、特定は得意でな！`,
            `むむっ！これは…！『${finalCreature.name}』だぎゃ！簡単な質問だったフライ！`
        ];
        const resultText = getRandomItem(successMessages);
        setMessages(prev => prev.slice(0, -1)); // Remove thinking bubble
        setMessages(prev => [...prev, 
            { id: Date.now()+2, sender: 'ebinator', text: resultText },
            { id: Date.now()+3, sender: 'ebinator', resultCreature: finalCreature }
        ]);
        setIsFinished(true);
        setIsThinking(false);
      } else if (nextCandidates.length === 0) {
        const failureMessages = [
            'むむ…ワガハイにも分からんかったぎゃ…矛盾しておるぞ！最初からやり直すでな！',
            'ぬぅ…！ワガハイの油が足りんかったか…特定失敗だぎゃ！すまん！',
            'これは難問だぎゃ…。降参だフライ！図鑑で探してみてくれ！'
        ];
        setMessages(prev => prev.slice(0, -1));
        setMessages(prev => [...prev, { id: Date.now()+2, sender: 'ebinator', text: getRandomItem(failureMessages) }]);
        setIsFinished(true);
        setIsThinking(false);
      } else {
        const newAsked = [...askedQuestions, currentQuestion];
        const nextQuestion = findNextBestQuestion(nextCandidates, newAsked);
        setAskedQuestions(newAsked);

        if(nextQuestion) {
            setCurrentQuestion(nextQuestion);
            setMessages(prev => prev.slice(0, -1));
            setMessages(prev => [...prev, { id: Date.now()+2, sender: 'ebinator', text: `ふむ…では、そいつは「${nextQuestion}」かね？` }]);
        } else {
            // No more questions to ask, but multiple candidates remain
            const failureMessages = [
                'くっ…絞りきれんかったぎゃ…すまん！もう一度挑戦してくれ！',
                'ここまでだが…特定には至らんかったフライ。ワガハイの負けだぎゃ…'
            ];
            setMessages(prev => prev.slice(0, -1));
            setMessages(prev => [...prev, { id: Date.now()+2, sender: 'ebinator', text: getRandomItem(failureMessages) }]);
            setIsFinished(true);
        }
        setIsThinking(false);
      }

    }, 1500); // Simulate thinking
  };

  return (
    <div className="w-full h-full flex flex-col bg-blue-50">
      <div className="p-4 bg-white shadow-md z-10 flex justify-between items-center">
          <h2 className="text-3xl font-display text-[#007BFF] text-center flex-1">エビネーター</h2>
          <div className="text-right text-sm text-gray-500 font-bold">
            残り候補: {isFinished ? '?' : candidates.length}
          </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => <ChatBubble key={msg.id} message={msg} onShowInEncyclopedia={onShowInEncyclopedia}/>)}
        <div ref={chatEndRef} />
      </div>
      <div className="p-4 bg-white border-t border-gray-200">
        {isFinished ? (
          <button
            onClick={startGame}
            className="w-full bg-[#007BFF] text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:bg-blue-600 transition-colors"
          >
            もう一度やる
          </button>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            <button disabled={isThinking} onClick={() => handleAnswer('yes')} className="bg-green-500 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:bg-green-600 transition-colors disabled:bg-gray-300">はい</button>
            <button disabled={isThinking} onClick={() => handleAnswer('no')} className="bg-red-500 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:bg-red-600 transition-colors disabled:bg-gray-300">いいえ</button>
            <button disabled={isThinking} onClick={() => handleAnswer('unknown')} className="bg-gray-400 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:bg-gray-500 transition-colors disabled:bg-gray-300">わからない</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Ebinator;