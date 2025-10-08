

import React, { useState, useRef, useCallback } from 'react';
import Header from './components/Header';
import SeminarInput from './components/SeminarInput';
import SeminarDisplay from './components/SeminarDisplay';
import Loader from './components/Loader';
import { generateSeminar } from './services/geminiService';
import { Seminar } from './types';

// Declare global variables from CDN scripts for TypeScript
declare const html2canvas: any;
declare const jspdf: any;

const App: React.FC = () => {
  const [description, setDescription] = useState<string>('');
  const [seminar, setSeminar] = useState<Seminar | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const seminarContentRef = useRef<HTMLDivElement>(null);

  const handleGenerateSeminar = useCallback(async () => {
    if (!description.trim()) return;

    setIsLoading(true);
    setError(null);
    setSeminar(null);

    try {
      const generatedData = await generateSeminar(description);
      setSeminar(generatedData);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [description]);
  
  const handleDownloadPdf = useCallback((language: 'bilingual' | 'english') => {
    const input = seminarContentRef.current;
    if (input) {
      const originalBg = input.style.backgroundColor;
      input.style.backgroundColor = 'white';

      html2canvas(input, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        onclone: (document: Document) => {
          const content = document.getElementById('seminar-content');
          if (!content) return;

          // Set slide card backgrounds to white for a clean PDF
          content.querySelectorAll('.pdf-slide-card').forEach(node => {
            const element = node as HTMLElement;
            element.style.backgroundColor = '#ffffff';
            element.style.borderColor = '#e5e7eb'; // gray-200
            const title = element.querySelector('.pdf-title-color');
            if (title) {
                (title as HTMLElement).style.borderColor = '#e5e7eb'; // gray-200
            }
          });

          // Set a base dark color for all text for readability on a white PDF background
          content.querySelectorAll('*').forEach(node => {
            (node as HTMLElement).style.color = '#1f2937'; // very-dark-gray
          });
          // Explicitly set title colors for visual hierarchy in the PDF
          content.querySelectorAll('.pdf-title-color').forEach(node => {
            (node as HTMLElement).style.color = '#2563eb'; // blue-600
          });

          // If English only is requested, hide all Arabic elements
          if (language === 'english') {
            content.querySelectorAll('[dir="rtl"]').forEach(node => {
              (node as HTMLElement).style.display = 'none';
            });
          }

          // Add a footer to the PDF content
          const pdfFooter = document.createElement('div');
          pdfFooter.style.marginTop = '40px';
          pdfFooter.style.paddingTop = '20px';
          pdfFooter.style.borderTop = '1px solid #e5e7eb'; // gray-200
          pdfFooter.style.textAlign = 'center';
          pdfFooter.style.fontSize = '12px';
          pdfFooter.style.color = '#6b7280'; // gray-500
          pdfFooter.innerHTML = '<p dir="rtl" style="margin:0;padding:2px; font-family: sans-serif;">تم انشاءه بواسطة علي ميثم</p>';
          content.appendChild(pdfFooter);
        }
      }).then((canvas: HTMLCanvasElement) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jspdf.jsPDF({
          orientation: 'p',
          unit: 'px',
          format: [canvas.width, canvas.height],
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${seminar?.mainTitle.en.replace(/[\s?]/g, '_') || 'seminar'}.pdf`);
        
        input.style.backgroundColor = originalBg;
      }).catch((err: any) => {
        console.error("PDF generation failed:", err);
        setError("فشل في إنشاء ملف PDF.");
        input.style.backgroundColor = originalBg;
      });
    }
  // FIX: Add missing dependencies `seminarContentRef` and `setError` to the `useCallback` hook to resolve "Cannot find name" errors.
  }, [seminar, seminarContentRef, setError]);


  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <SeminarInput
          description={description}
          setDescription={setDescription}
          onGenerate={handleGenerateSeminar}
          isLoading={isLoading}
        />
        {isLoading && <Loader />}
        {error && (
          <div className="text-center my-4 p-4 bg-red-900 border border-red-700 rounded-lg max-w-2xl mx-auto">
            <p className="font-bold">حدث خطأ:</p>
            <p>{error}</p>
          </div>
        )}
        {seminar && !isLoading && (
          <div className="mt-8 flex flex-col items-center">
            <SeminarDisplay ref={seminarContentRef} seminar={seminar} />
             <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <button
                  onClick={() => handleDownloadPdf('english')}
                  className="w-full bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
                >
                  تحميل (انجليزي فقط) / Download (English Only)
                </button>
                <button
                  onClick={() => handleDownloadPdf('bilingual')}
                  className="w-full bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
                >
                  تحميل (مترجم) / Download (Bilingual)
                </button>
             </div>
          </div>
        )}
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>تم انشاءه بواسطة علي ميثم</p>
      </footer>
    </div>
  );
};

export default App;