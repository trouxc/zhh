import React from 'react';

interface SeminarInputProps {
  description: string;
  setDescription: (description: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const SeminarInput: React.FC<SeminarInputProps> = ({ description, setDescription, onGenerate, isLoading }) => {
  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl p-6">
        <label htmlFor="seminar-description" className="block text-xl font-semibold text-white mb-3">
          صف السمنار الخاص بك / Describe Your Seminar
        </label>
        <textarea
          id="seminar-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="مثال: سمنار عن أحدث التطورات في الذكاء الاصطناعي... / Example: A seminar on the latest advancements in AI..."
          className="w-full h-32 p-4 bg-gray-900 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 resize-none"
          disabled={isLoading}
          aria-label="وصف السمنار"
        />
        <button
          onClick={onGenerate}
          disabled={isLoading || !description.trim()}
          className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 transition-transform transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none"
          aria-live="polite"
        >
          {isLoading ? 'جاري الإنشاء...' : 'إنشاء السمنار / Generate Seminar'}
        </button>
      </div>
    </div>
  );
};

export default SeminarInput;