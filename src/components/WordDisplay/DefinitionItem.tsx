import React from "react";
import type { Definition } from "../../types/dictionary";

interface DefinitionItemProps {
  definition: Definition;
  defIndex: number;
  totalDefinitions: number;
  darkMode: boolean;
  onSynonymClick: (word: string) => void;
  onAntonymClick: (word: string) => void;
}

const DefinitionItem: React.FC<DefinitionItemProps> = ({
  definition,
  defIndex,
  totalDefinitions,
  darkMode,
  onSynonymClick,
  onAntonymClick,
}) => {
  return (
    <div
      className={`pb-6 ${defIndex < totalDefinitions - 1 ? "border-b" : ""} ${
        darkMode ? "border-gray-700" : "border-gray-200"
      }`}
    >
      <p className="text-lg mb-3">{definition.definition}</p>

      {definition.example && (
        <div
          className={`ml-4 pl-4 border-l-2 ${darkMode ? "border-gray-600" : "border-gray-300"}`}
        >
          <p
            className={`italic ${darkMode ? "text-gray-400" : "text-gray-600"}`}
          >
            "{definition.example}"
          </p>
        </div>
      )}

      {(definition.synonyms.length > 0 || definition.antonyms.length > 0) && (
        <div className="mt-4 flex flex-wrap gap-3">
          {definition.synonyms.slice(0, 5).map((synonym, synIndex) => (
            <button
              key={synIndex}
              onClick={() => onSynonymClick(synonym)}
              className={`px-3 py-1 rounded-full text-sm ${
                darkMode
                  ? "bg-green-900/30 text-green-300 hover:bg-green-800/30"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }`}
            >
              {synonym}
            </button>
          ))}
          {definition.antonyms.slice(0, 5).map((antonym, antIndex) => (
            <button
              key={antIndex}
              onClick={() => onAntonymClick(antonym)}
              className={`px-3 py-1 rounded-full text-sm ${
                darkMode
                  ? "bg-red-900/30 text-red-300 hover:bg-red-800/30"
                  : "bg-red-100 text-red-700 hover:bg-red-200"
              }`}
            >
              {antonym}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DefinitionItem;
