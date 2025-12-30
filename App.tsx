
import React, { useState, useCallback } from 'react';
import { Character, GenerationStep } from './types';
import { generateCharacterData, generateCharacterPortrait } from './services/geminiService';
import CharacterDisplay from './components/CharacterDisplay';

const App: React.FC = () => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [step, setStep] = useState<GenerationStep>(GenerationStep.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    try {
      setError(null);
      setStep(GenerationStep.GENERATING_DATA);
      
      // Step 1: Generate character metadata
      const charData = await generateCharacterData();
      setCharacter(charData);
      
      // Step 2: Start portrait generation immediately after
      setStep(GenerationStep.GENERATING_PORTRAIT);
      const portrait = await generateCharacterPortrait(charData);
      
      setCharacter(prev => prev ? { ...prev, portraitUrl: portrait } : null);
      setStep(GenerationStep.COMPLETED);
    } catch (err) {
      console.error(err);
      setError("The magic failed. Please try again.");
      setStep(GenerationStep.ERROR);
    }
  }, []);

  return (
    <div className="min-h-screen magic-bg text-slate-100 flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 blur-[120px] rounded-full"></div>
      </div>

      <main className="relative z-10 w-full flex flex-col items-center space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500">
            HERO FORGE
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto text-sm md:text-base font-light tracking-wide uppercase">
            Summon unique souls from the cosmic void using Gemini AI
          </p>
        </div>

        {/* Character Sheet Area */}
        <div className="w-full flex justify-center min-h-[400px]">
          {step === GenerationStep.IDLE ? (
            <div className="flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-700 rounded-3xl p-12 w-full max-w-4xl h-[400px]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <p className="text-lg">Click the button below to summon a hero</p>
            </div>
          ) : step === GenerationStep.GENERATING_DATA ? (
            <div className="flex flex-col items-center justify-center space-y-6">
               <div className="relative">
                  <div className="w-24 h-24 border-4 border-amber-500/20 rounded-full"></div>
                  <div className="absolute inset-0 w-24 h-24 border-t-4 border-amber-500 rounded-full animate-spin"></div>
               </div>
               <p className="text-xl font-medium text-amber-200 animate-pulse tracking-widest uppercase">Consulting the Oracles...</p>
            </div>
          ) : character && (
            <CharacterDisplay 
              character={character} 
              loadingPortrait={step === GenerationStep.GENERATING_PORTRAIT} 
            />
          )}
        </div>

        {/* Interaction Area */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleGenerate}
            disabled={step === GenerationStep.GENERATING_DATA || step === GenerationStep.GENERATING_PORTRAIT}
            className={`
              group relative px-12 py-5 rounded-full font-bold text-lg transition-all duration-300
              ${(step === GenerationStep.GENERATING_DATA || step === GenerationStep.GENERATING_PORTRAIT) 
                ? 'bg-slate-800 cursor-not-allowed text-slate-500' 
                : 'bg-white text-slate-900 hover:scale-105 active:scale-95 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]'}
            `}
          >
            <span className="relative z-10 flex items-center gap-3">
              {(step === GenerationStep.GENERATING_DATA || step === GenerationStep.GENERATING_PORTRAIT) ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Forging...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {character ? 'Summon Another' : 'Summon Hero'}
                </>
              )}
            </span>
          </button>
          
          {error && (
            <p className="text-red-400 text-sm font-medium animate-bounce">
              {error}
            </p>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 text-slate-600 text-[10px] uppercase tracking-[0.2em] font-bold">
        Powered by Gemini 3 Flash & 2.5 Flash Image
      </footer>
    </div>
  );
};

export default App;
