
import React from 'react';
import { University } from '../types';
import { PlusCircleIcon, CheckCircleIcon } from './Icons';

interface UniversityCardProps {
  university: University;
  onSelect: (university: University) => void;
  onShortlist: (university: University) => void;
  isShortlisted: boolean;
}

const CountryBadge: React.FC<{ country: string }> = ({ country }) => {
    const countryColors: { [key: string]: string } = {
        "United Kingdom": "bg-blue-100 text-blue-800",
        "Australia": "bg-green-100 text-green-800",
        "Canada": "bg-red-100 text-red-800",
    };
    return <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${countryColors[country]}`}>{country}</span>;
}


const UniversityCard: React.FC<UniversityCardProps> = ({ university, onSelect, onShortlist, isShortlisted }) => {
  const handleShortlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShortlist(university);
  };
    
  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer border border-gray-200 overflow-hidden flex flex-col"
      onClick={() => onSelect(university)}
    >
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-brand-dark pr-4">{university.name}</h3>
          <CountryBadge country={university.country} />
        </div>
        <p className="text-sm text-gray-500 mb-4">QS Ranking 2025 (English): {university.qsRanking2025}</p>
        
        <div className="space-y-2">
            <p className="text-sm text-gray-800"><span className="font-semibold">Funding:</span> {university.fundingOutlook}</p>
            <p className="text-sm text-gray-800"><span className="font-semibold">Application:</span> {university.applicationNuances}</p>
        </div>
      </div>

      <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-between items-center">
        <button
          onClick={handleShortlistClick}
          className={`flex items-center space-x-2 text-sm font-medium py-2 px-3 rounded-md transition-colors duration-200 ${
            isShortlisted 
              ? 'text-green-700 bg-green-100 hover:bg-green-200' 
              : 'text-brand-medium hover:bg-indigo-100'
          }`}
        >
          {isShortlisted ? <CheckCircleIcon className="h-5 w-5" /> : <PlusCircleIcon className="h-5 w-5" />}
          <span>{isShortlisted ? 'Shortlisted' : 'Add to Shortlist'}</span>
        </button>
        <span className="text-sm font-semibold text-brand-medium hover:text-brand-dark">
          View Details &rarr;
        </span>
      </div>
    </div>
  );
};

export default UniversityCard;