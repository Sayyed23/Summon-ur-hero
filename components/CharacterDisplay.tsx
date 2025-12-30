
import React from 'react';
import { Character } from '../types';
import StatBadge from './StatBadge';

interface CharacterDisplayProps {
  character: Character;
  loadingPortrait: boolean;
}

const CharacterDisplay: React.FC<CharacterDisplayProps> = ({ character, loadingPortrait }) => {
  return (
    <div className="w-full max-w-4xl bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row">
        {/* Portrait Section */}
        <div className="w-full md:w-1/3 relative aspect-square md:aspect-auto">
          {loadingPortrait ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 animate-pulse">
              <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-xs text-amber-200/50 uppercase tracking-widest">Painting Soul...</p>
            </div>
          ) : character.portraitUrl ? (
            <img 
              src={character.portraitUrl} 
              alt={character.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
               <span className="text-slate-600 italic">No Portrait</span>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="flex-1 p-6 md:p-8 space-y-6">
          <header>
            <h2 className="text-4xl font-bold text-white mb-1 leading-tight">{character.name}</h2>
            <div className="flex items-center gap-3 text-amber-500 font-medium">
              <span className="bg-amber-500/10 px-3 py-1 rounded-full text-xs uppercase tracking-widest border border-amber-500/20">
                {character.race} {character.class}
              </span>
              <span className="text-slate-500 text-sm">•</span>
              <span className="text-sm italic text-slate-400">{character.alignment}</span>
            </div>
          </header>

          <section className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            <StatBadge label="Strength" value={character.stats.strength} />
            <StatBadge label="Dexterity" value={character.stats.dexterity} />
            <StatBadge label="Constitution" value={character.stats.constitution} />
            <StatBadge label="Intelligence" value={character.stats.intelligence} />
            <StatBadge label="Wisdom" value={character.stats.wisdom} />
            <StatBadge label="Charisma" value={character.stats.charisma} />
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Background</h3>
            <p className="text-slate-300 leading-relaxed font-light italic">
              "{character.backstory}"
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CharacterDisplay;
