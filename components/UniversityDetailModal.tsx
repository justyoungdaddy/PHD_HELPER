import React from 'react';
import { University } from '../types';
import { XCircleIcon, PlusCircleIcon, CheckCircleIcon, ExternalLinkIcon } from './Icons';

interface UniversityDetailModalProps {
  university: University | null;
  onClose: () => void;
  onShortlist: (university: University) => void;
  isShortlisted: boolean;
}

const UniversityDetailModal: React.FC<UniversityDetailModalProps> = ({ university, onClose, onShortlist, isShortlisted }) => {
  if (!university) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b p-6 z-10">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold text-brand-dark">{university.name}</h2>
                <p className="text-md text-gray-600 mt-1">{university.country} | QS Ranking: {university.qsRanking2025}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
                <XCircleIcon className="h-8 w-8" />
              </button>
            </div>
        </div>

        <div className="p-8 space-y-6">
          <section>
            <h3 className="text-xl font-semibold text-brand-dark mb-2 border-b-2 border-brand-light pb-1">Program Focus & Prestige</h3>
            <p className="text-gray-700 leading-relaxed">{university.details.programFocus}</p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-brand-dark mb-2 border-b-2 border-brand-light pb-1">Admissions</h3>
            <p className="text-gray-700 leading-relaxed">{university.details.admissions}</p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-brand-dark mb-2 border-b-2 border-brand-light pb-1">Funding</h3>
            <p className="text-gray-700 leading-relaxed">{university.details.funding}</p>
          </section>
          
          <section>
            <h3 className="text-xl font-semibold text-brand-dark mb-2 border-b-2 border-brand-light pb-1">Key Strengths</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
                {university.keyStrengths.map((strength, index) => <li key={index}>{strength}</li>)}
            </ul>
          </section>
        </div>

        <div className="sticky bottom-0 bg-gray-100 p-6 border-t flex justify-between items-center">
            <a 
              href={university.courseLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 text-md font-medium py-2 px-4 rounded-md transition-colors duration-200 text-brand-medium border border-brand-medium hover:bg-indigo-50"
            >
              <ExternalLinkIcon className="h-5 w-5" />
              <span>Visit Program Page</span>
            </a>
            <button
              onClick={() => onShortlist(university)}
              className={`flex items-center space-x-2 text-md font-medium py-2 px-4 rounded-md transition-colors duration-200 ${
                isShortlisted 
                  ? 'text-white bg-green-600 hover:bg-green-700' 
                  : 'text-white bg-brand-medium hover:bg-brand-dark'
              }`}
            >
              {isShortlisted ? <CheckCircleIcon className="h-6 w-6" /> : <PlusCircleIcon className="h-6 w-6" />}
              <span>{isShortlisted ? 'Added to Shortlist' : 'Add to Shortlist'}</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default UniversityDetailModal;