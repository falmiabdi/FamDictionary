import React from "react";
import type { Meaning } from "../../types/dictionary"; 
import DefinitionItem from "./DefinitionItem";

interface MeaningCardProps {
  meaning: Meaning;
  index: number;
  darkMode: boolean;
  onSynonymClick: (word: string) => void;
  onAntonymClick: (word: string) => void;
}

const MeaningCard: React.FC<MeaningCardProps> = ({
  meaning,
  index,
  darkMode,
  onSynonymClick,
  onAntonymClick,
}) => {
  return (
    <div key={index} className="border-l-4 border-blue-500 pl-6">
      <div className="flex items-center gap-4 mb-6">
        <span
          className={`px-4 py-2 rounded-full font-medium ${
            darkMode
              ? "bg-blue-900/30 text-blue-300"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {meaning.partOfSpeech}
        </span>
      </div>

      <div className="space-y-6">
        {meaning.definitions.map((def, defIndex) => (
          <DefinitionItem
            key={defIndex}
            definition={def}
            defIndex={defIndex}
            totalDefinitions={meaning.definitions.length}
            darkMode={darkMode}
            onSynonymClick={onSynonymClick}
            onAntonymClick={onAntonymClick}
          />
        ))}
      </div>
    </div>
  );
};

export default MeaningCard;
