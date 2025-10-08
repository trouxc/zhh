import React from 'react';
import { Seminar } from '../types';
import SlideCard from './SlideCard';

interface SeminarDisplayProps {
  seminar: Seminar;
}

const SeminarDisplay = React.forwardRef<HTMLDivElement, SeminarDisplayProps>(({ seminar }, ref) => {
  return (
    <div ref={ref} className="w-full max-w-4xl mx-auto p-8 bg-gray-900 rounded-lg" id="seminar-content">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-white mb-4 pdf-title-color">
            {seminar.mainTitle.en}
            <span className="block text-3xl text-gray-300 mt-2 font-normal" dir="rtl">
                {seminar.mainTitle.ar}
            </span>
        </h2>
        <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
      </div>
      <div>
        {seminar.slides.map((slide, index) => (
          <SlideCard key={index} slide={slide} index={index + 1} />
        ))}
      </div>
    </div>
  );
});

SeminarDisplay.displayName = 'SeminarDisplay';

export default SeminarDisplay;