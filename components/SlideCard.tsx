
import React from 'react';
import { Slide } from '../types';

interface SlideCardProps {
  slide: Slide;
  index: number;
}

const SlideCard: React.FC<SlideCardProps> = ({ slide, index }) => {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 mb-6 border border-slate-700 break-inside-avoid pdf-slide-card">
      <h3 className="text-2xl font-bold text-blue-400 mb-4 border-b-2 border-slate-700 pb-2 pdf-title-color">
        {`Slide ${index}: ${slide.title.en}`}
        <span className="block text-xl font-normal text-gray-300 mt-1" dir="rtl">
          {`الشريحة ${index}: ${slide.title.ar}`}
        </span>
      </h3>
      <ul className="list-disc list-inside space-y-3 text-gray-200">
        {slide.content.map((point, i) => (
          <li key={i} className="leading-relaxed">
            {point.en}
            <span className="block text-gray-400 mt-1" dir="rtl">{point.ar}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SlideCard;
