import React from "react";

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  return (
    <div
      className={`mt-12 py-8 border-t ${darkMode ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"}`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
            Powered by{"  Falmi Abdi Jabessa"}
            <a
              href="https://dictionaryapi.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Free Dictionary API
            </a>
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://dictionaryapi.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm ${darkMode ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
            >
              API Documentation 
            </a>
            <a
              href="https://github.com/meetDeveloper/freeDictionaryAPI"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm ${darkMode ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
