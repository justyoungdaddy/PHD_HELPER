import React, { useState, useCallback, useMemo } from 'react';
import { University, View, Country, PhDModel } from './types';
import { phdModelsData, universitiesData, applicationGuideContent } from './data/content';
import UniversityCard from './components/UniversityCard';
import UniversityDetailModal from './components/UniversityDetailModal';
import { DownloadIcon, NoteIcon, DocumentTextIcon, ChatBubbleIcon } from './components/Icons';
import { GoogleGenAI } from "@google/genai";
import MarkdownRenderer from './components/MarkdownRenderer';
import Chatbot from './components/Chatbot';

// --- Header Component ---
const Header: React.FC<{ activeView: View; setView: (view: View) => void }> = ({ activeView, setView }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navItems: { id: View; label: string }[] = [
        { id: 'welcome', label: 'Welcome' },
        { id: 'comparison', label: 'Compare Models' },
        { id: 'explorer', label: 'Explore Universities' },
        { id: 'guide', label: 'Application Guide' },
        { id: 'shortlist', label: 'My Shortlist' },
    ];

    const handleNavClick = (view: View) => {
        setView(view);
        setIsMenuOpen(false); // Close menu on navigation
    };

    return (
        <header className="bg-brand-dark shadow-lg sticky top-0 z-30">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-bold text-white">PhD Navigator</h1>
                        <p className="text-sm text-brand-light">Your Guide to Doctoral Studies in English</p>
                    </div>
                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleNavClick(item.id)}
                                    className={`${
                                        activeView === item.id
                                            ? 'bg-brand-medium text-white'
                                            : 'text-gray-300 hover:bg-brand-medium hover:text-white'
                                    } px-3 py-2 rounded-md text-sm font-medium transition-colors`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            data-testid="hamburger-button"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-medium focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </nav>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`${
                                    activeView === item.id
                                        ? 'bg-brand-medium text-white'
                                        : 'text-gray-300 hover:bg-brand-medium hover:text-white'
                                } block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

import Chat from './components/Chat';
import { Message } from './types';

// --- Welcome View ---
const WelcomeView: React.FC<{
    handleAnalyzeResume: (file: File) => void;
    isAnalyzing: boolean;
    analysisError: string | null;
    messages: Message[];
    onSendMessage: (message: string) => void;
    isSending: boolean;
}> = ({ handleAnalyzeResume, isAnalyzing, analysisError, messages, onSendMessage, isSending }) => {
    const [resumeFile, setResumeFile] = useState<File | null>(null);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setResumeFile(e.target.files[0]);
        }
    };

    const onAnalyzeClick = () => {
        if (resumeFile) {
            handleAnalyzeResume(resumeFile);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-lg border border-gray-200">
            <div className="text-center p-8">
                <h2 className="text-4xl font-bold text-brand-dark mb-4">Welcome to the PhD Navigator</h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-6">
                    This tool provides a comprehensive, comparative analysis of doctoral programs in English across the United Kingdom, Australia, and Canada. Navigate distinct educational philosophies, application procedures, and funding structures to make an informed, strategic decision.
                </p>
                {messages.length === 0 && (
                    <div className="mt-8 p-6 border-2 border-dashed rounded-lg max-w-3xl mx-auto">
                        <h3 className="text-xl font-semibold text-brand-dark mb-3">AI-Powered Resume Analysis</h3>
                        <p className="text-gray-600 mb-4">Get personalized advice. Upload your resume (PDF) and our AI advisor will analyze it against the requirements of UK, Australian, and Canadian PhD programs.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
                            <label htmlFor="resume-upload" className="cursor-pointer bg-gray-200 text-brand-dark font-bold py-2 px-4 rounded-md hover:bg-gray-300 transition-colors">
                                {resumeFile ? `Selected: ${resumeFile.name}` : 'Select Resume (PDF)'}
                            </label>
                            <input id="resume-upload" type="file" accept=".pdf" className="hidden" onChange={onFileChange} />
                            <button
                                onClick={onAnalyzeClick}
                                disabled={!resumeFile || isAnalyzing}
                                className="bg-brand-medium text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isAnalyzing ? 'Analyzing...' : 'Analyze Resume'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {isAnalyzing && (
                <div className="text-center p-8 border-t">
                    <div className="flex justify-center items-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-dark"></div>
                        <p className="ml-3 text-gray-700">Analyzing your resume, please wait...</p>
                    </div>
                </div>
            )}
            {analysisError && <div className="text-center p-8 border-t text-red-600 font-semibold">{analysisError}</div>}
            {messages.length > 0 && (
                <Chat messages={messages} onSendMessage={onSendMessage} isSending={isSending} />
            )}
        </div>
    );
};


// --- Comparison View ---
const ComparisonView: React.FC = () => (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        <div className="p-6">
            <h2 className="text-3xl font-bold text-brand-dark">The Three Models of Doctoral Education</h2>
            <p className="mt-2 text-gray-600">Understanding these fundamental differences is paramount, as they dictate program structure, application strategy, and the nature of the intellectual experience.</p>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                    <tr>
                        <th scope="col" className="px-6 py-3 font-bold text-brand-dark">Feature</th>
                        <th scope="col" className="px-6 py-3">Canada (North American Model)</th>
                        <th scope="col" className="px-6 py-3">United Kingdom</th>
                        <th scope="col" className="px-6 py-3">Australia</th>
                    </tr>
                </thead>
                <tbody>
                    {phdModelsData.map((model, index) => (
                        <tr key={index} className="bg-white border-b hover:bg-gray-50">
                            <th scope="row" className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">{model.feature}</th>
                            <td className="px-6 py-4">{model.canada}</td>
                            <td className="px-6 py-4">{model.uk}</td>
                            <td className="px-6 py-4">{model.australia}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);


// --- Explorer View ---
const ExplorerView: React.FC<{
    shortlist: University[];
    handleShortlistToggle: (uni: University) => void;
    setSelectedUniversity: (uni: University | null) => void;
}> = ({ shortlist, handleShortlistToggle, setSelectedUniversity }) => {
    const [activeCountry, setActiveCountry] = useState<Country | 'All'>('All');
    const [sortOrder, setSortOrder] = useState<string>('default');

    const getSortableRank = (rank: string): number => {
        if (rank.startsWith('=')) {
            return parseInt(rank.substring(1), 10);
        }
        if (rank.includes('-')) {
            return parseInt(rank.split('-')[0], 10);
        }
        if (rank.toLowerCase().includes('top')) {
            return 51; // Treat "Top 100" like "51-100"
        }
        const num = parseInt(rank, 10);
        return isNaN(num) ? 999 : num;
    };

    const getFundingScore = (uni: University): number => {
        const outlook = uni.fundingOutlook.toLowerCase();
        if (outlook.includes('limited')) return 5;
        if (outlook.includes('highly competitive')) return 4;
        if (outlook.includes('partial')) return 3;
        if (outlook.includes('moderate') || outlook.includes('competitive funding packages')) return 2;
        if (outlook.includes('full fee') || outlook.includes('comprehensive') || outlook.includes('guaranteed')) return 1;
        if (outlook.includes('competitive')) return 3;
        return 99; // Default for unknown cases
    };


    const filteredAndSortedUniversities = useMemo(() => {
        let result = activeCountry === 'All' 
            ? [...universitiesData]
            : universitiesData.filter(uni => uni.country === activeCountry);
        
        const [sortKey, sortDirection] = sortOrder.split('_');

        if (sortKey && sortKey !== 'default') {
            result.sort((a, b) => {
                let comparison = 0;
                if (sortKey === 'rank') {
                    comparison = getSortableRank(a.qsRanking2025) - getSortableRank(b.qsRanking2025);
                } else if (sortKey === 'name') {
                    comparison = a.name.localeCompare(b.name);
                } else if (sortKey === 'funding') {
                    comparison = getFundingScore(a) - getFundingScore(b);
                }
                return sortDirection === 'asc' ? comparison : -comparison;
            });
        }
        // If sortOrder is 'default', we don't sort and return the filtered list in its original order.
        return result;

    }, [activeCountry, sortOrder]);

    const countryFilters: { id: Country | 'All', label: string }[] = [
        { id: 'All', label: 'All Countries' },
        { id: Country.UK, label: 'United Kingdom' },
        { id: Country.Australia, label: 'Australia' },
        { id: Country.Canada, label: 'Canada' },
    ];
    
    return (
        <div>
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-brand-dark">Explore Universities</h2>
                <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Filter and sort through premier programs. Click on a card for full details or add it to your shortlist for later.</p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md border mb-8 sticky top-24 z-20 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2 flex-wrap justify-center">
                    <span className="font-semibold text-gray-700 mr-2 hidden sm:inline">Filter by:</span>
                    {countryFilters.map(filter => (
                        <button key={filter.id} onClick={() => setActiveCountry(filter.id)} className={`px-3 py-1 sm:px-4 sm:py-2 text-sm font-medium rounded-full transition-colors ${activeCountry === filter.id ? 'bg-brand-medium text-white shadow' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                            {filter.label}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    <label htmlFor="sort-order" className="font-semibold text-gray-700">Sort by:</label>
                    <select id="sort-order" value={sortOrder} onChange={e => setSortOrder(e.target.value)} className="rounded-md border-gray-300 shadow-sm focus:border-brand-medium focus:ring focus:ring-brand-medium focus:ring-opacity-50 text-sm">
                        <option value="default">Default</option>
                        <optgroup label="By Difficulty">
                            <option value="rank_asc">Hardest First</option>
                            <option value="rank_desc">Easiest First</option>
                        </optgroup>
                        <optgroup label="By Name">
                            <option value="name_asc">Name (A-Z)</option>
                            <option value="name_desc">Name (Z-A)</option>
                        </optgroup>
                        <optgroup label="By Funding">
                            <option value="funding_asc">Best First</option>
                            <option value="funding_desc">Most Competitive First</option>
                        </optgroup>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAndSortedUniversities.map(uni => (
                    <UniversityCard
                        key={uni.id}
                        university={uni}
                        onSelect={setSelectedUniversity}
                        onShortlist={handleShortlistToggle}
                        isShortlisted={shortlist.some(s => s.id === uni.id)}
                    />
                ))}
            </div>
        </div>
    );
};


// --- Application Guide View ---
const ApplicationGuideView: React.FC = () => (
    <div className="bg-white rounded-lg shadow-lg border p-8 space-y-10">
        <div>
            <h2 className="text-3xl font-bold text-brand-dark mb-4">{applicationGuideContent.title}</h2>
            {applicationGuideContent.sections.map((section, idx) => (
                <div key={idx} className="mt-6 border-l-4 border-brand-light pl-4">
                    <h3 className="text-xl font-semibold text-brand-dark">{section.title}</h3>
                    <p className="text-gray-700 mt-1">{section.content}</p>
                </div>
            ))}
        </div>
        <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{applicationGuideContent.supervisorSearch.title}</h2>
            <p className="text-gray-700 leading-relaxed">{applicationGuideContent.supervisorSearch.content}</p>
        </div>
        <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">{applicationGuideContent.funding.title}</h2>
            <div className="space-y-4">
                {applicationGuideContent.funding.points.map((point, idx) => (
                    <div key={idx} className="bg-gray-50 p-4 rounded-md">
                        <h4 className="font-bold text-brand-dark">{point.country}</h4>
                        <p className="text-gray-700">{point.description}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// --- Shortlist View ---
const ShortlistView: React.FC<{ 
    shortlist: University[]; 
    notes: string; 
    setNotes: (notes: string) => void;
    handleRemoveFromShortlist: (id: number) => void; 
}> = ({ shortlist, notes, setNotes, handleRemoveFromShortlist }) => {
    
    const downloadShortlist = useCallback(() => {
        if (shortlist.length === 0) {
            alert("Your shortlist is empty.");
            return;
        }
        const headers = "University,Country,QS Ranking,Funding Outlook,Application Nuances\n";
        const rows = shortlist.map(u => 
            `"${u.name}","${u.country}","${u.qsRanking2025}","${u.fundingOutlook.replace(/"/g, '""')}","${u.applicationNuances.replace(/"/g, '""')}"`
        ).join("\n");
        
        const csvContent = "data:text/csv;charset=utf-8," + encodeURIComponent(headers + rows);
        const link = document.createElement("a");
        link.setAttribute("href", csvContent);
        link.setAttribute("download", "phd_shortlist.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [shortlist]);

    const downloadNotes = useCallback(() => {
        if (!notes.trim()) {
            alert("Your notes are empty.");
            return;
        }
        const blob = new Blob([notes], { type: 'text/plain' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'phd_notes.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [notes]);
    
    const downloadReportAsPDF = useCallback(() => {
        if (shortlist.length === 0 && !notes.trim()) {
            alert("Your shortlist and notes are empty.");
            return;
        }
    
        const { jsPDF } = (window as any).jspdf;
        const doc = new jsPDF();
        const pageHeight = doc.internal.pageSize.height;
        const margin = 14;
        let y = 20;
    
        const checkPageBreak = (neededHeight: number) => {
            if (y + neededHeight > pageHeight - margin) {
                doc.addPage();
                y = margin;
            }
        };
    
        doc.setFontSize(22);
        doc.setFont(undefined, 'bold');
        doc.text("PhD Application Shortlist Report", 105, y, { align: 'center' });
        y += 20;
    
        if (shortlist.length > 0) {
            checkPageBreak(15);
            doc.setFontSize(18);
            doc.text("Shortlisted Universities", margin, y);
            y += 10;
    
            shortlist.forEach(uni => {
                checkPageBreak(40);
                doc.setFontSize(14);
                doc.setFont(undefined, 'bold');
                doc.text(uni.name, margin, y);
                y += 8;
    
                doc.setFont(undefined, 'normal');
                doc.setFontSize(10);
                
                const addSection = (title: string, content: string) => {
                    doc.setFont(undefined, 'bold');
                    const splitTitle = doc.splitTextToSize(title, 180);
                    checkPageBreak(splitTitle.length * 5 + 5);
                    doc.text(splitTitle, margin, y);
                    y += splitTitle.length * 4;
                    
                    doc.setFont(undefined, 'normal');
                    const splitContent = doc.splitTextToSize(content, 180);
                    checkPageBreak(splitContent.length * 5);
                    doc.text(splitContent, margin + 2, y);
                    y += splitContent.length * 4 + 4;
                };

                addSection('Details', `Country: ${uni.country} | QS Ranking 2025 (English): ${uni.qsRanking2025}`);
                addSection('Program Focus', uni.details.programFocus);
                addSection('Admissions', uni.details.admissions);
                addSection('Funding', uni.details.funding);
                y += 5; // Extra space between universities
            });
        }
    
        if (notes.trim()) {
            checkPageBreak(20);
            doc.setFontSize(18);
            doc.setFont(undefined, 'bold');
            doc.text("My Notes", margin, y);
            y += 10;
            
            doc.setFontSize(11);
            doc.setFont(undefined, 'normal');
            const splitNotes = doc.splitTextToSize(notes, 182);
            checkPageBreak(splitNotes.length * 6);
            doc.text(splitNotes, margin, y);
        }
    
        doc.save("phd_navigator_report.pdf");
    }, [shortlist, notes]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg border">
                <h2 className="text-3xl font-bold text-brand-dark mb-6">My Shortlisted Universities ({shortlist.length})</h2>
                {shortlist.length > 0 ? (
                    <div className="space-y-4">
                        {shortlist.map(uni => (
                            <div key={uni.id} className="flex items-center justify-between bg-gray-50 p-4 rounded-md">
                                <div>
                                    <p className="font-bold text-brand-dark">{uni.name}</p>
                                    <p className="text-sm text-gray-500">{uni.country}</p>
                                </div>
                                <button onClick={() => handleRemoveFromShortlist(uni.id)} className="text-red-500 hover:text-red-700 font-semibold">Remove</button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-600">Your shortlist is empty. Go to the "Explore Universities" tab to add programs.</p>
                )}
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg border">
                <h2 className="text-2xl font-bold text-brand-dark mb-4">My Notes & Downloads</h2>
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Jot down your thoughts, questions for supervisors, application deadlines, etc..."
                    className="w-full h-64 p-3 border rounded-md focus:ring-2 focus:ring-brand-medium focus:border-brand-medium transition"
                ></textarea>
                <div className="mt-4 grid grid-cols-1 gap-3">
                    <button onClick={downloadReportAsPDF} className="w-full flex items-center justify-center gap-2 bg-red-700 text-white font-bold py-2 px-4 rounded-md hover:bg-red-800 transition-colors disabled:opacity-50" disabled={shortlist.length === 0 && !notes.trim()}>
                        <DocumentTextIcon className="h-5 w-5" /> Download Report (PDF)
                    </button>
                    <div className="flex gap-3">
                        <button onClick={downloadShortlist} className="flex-1 flex items-center justify-center gap-2 bg-brand-medium text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors disabled:opacity-50" disabled={shortlist.length === 0}>
                            <DownloadIcon className="h-5 w-5" /> Shortlist (CSV)
                        </button>
                        <button onClick={downloadNotes} className="flex-1 flex items-center justify-center gap-2 bg-accent-gold text-brand-dark font-bold py-2 px-4 rounded-md hover:opacity-80 transition-opacity disabled:opacity-50" disabled={!notes.trim()}>
                            <NoteIcon className="h-5 w-5" /> Notes (TXT)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Main App Component ---
const App: React.FC = () => {
  const [view, setView] = useState<View>('welcome');
  const [shortlist, setShortlist] = useState<University[]>([]);
  const [notes, setNotes] = useState<string>("");
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);

  const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: {
            data: await base64EncodedDataPromise,
            mimeType: file.type
        }
    };
  }

  const handleAnalyzeResume = async (file: File) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setMessages([]);

    try {
      if (!import.meta.env.VITE_API_KEY) {
        setAnalysisError("API key is not configured. Please contact support.");
        setIsAnalyzing(false);
        return;
      }
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

      const pdfPart = await fileToGenerativePart(file);

      const universityList = universitiesData.map(u => `${u.name} (${u.country}) - Strengths: ${u.keyStrengths.join(', ')}`).join('\n');
      const prompt = `You are a friendly and encouraging academic advisor. Your goal is to help the user find the right PhD program. Start by analyzing their resume and providing a detailed analysis. Then, ask clarifying questions to better understand their profile and interests. Use the following list of universities to make recommendations when appropriate:\n\n${universityList}\n\nKeep your tone conversational and your responses helpful and concise.`;
      
      const textPart = { text: prompt };

      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: { parts: [textPart, pdfPart] },
      });

      setMessages([{ text: response.text, isUser: false }]);

    } catch (error) {
      console.error("Error analyzing resume:", error);
      let errorMessage = "An error occurred during analysis. Please try again.";
      if (error instanceof Error && error.message.includes('400')) {
        errorMessage = "The uploaded file could not be processed. Please ensure it is a valid, uncorrupted PDF and try again.";
      }
      setAnalysisError(errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    setIsSending(true);
    const newMessages: Message[] = [...messages, { text: message, isUser: true }];
    setMessages(newMessages);

    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
      const chat = ai.startChat({
        history: newMessages.map(msg => ({
          role: msg.isUser ? 'user' : 'model',
          parts: [{ text: msg.text }],
        })),
      });

      const response = await chat.sendMessage(message);
      setMessages([...newMessages, { text: response.text, isUser: false }]);

    } catch (error) {
      console.error("Error sending message:", error);
      setMessages([...newMessages, { text: "Sorry, I encountered an error. Please try again.", isUser: false }]);
    } finally {
      setIsSending(false);
    }
  };
  
  const handleShortlistToggle = (university: University) => {
      setShortlist(prev => 
          prev.some(s => s.id === university.id)
              ? prev.filter(s => s.id !== university.id)
              : [...prev, university]
      );
  };
  
  const handleRemoveFromShortlist = (id: number) => {
      setShortlist(prev => prev.filter(s => s.id !== id));
  };

  const renderView = () => {
    switch (view) {
      case 'welcome':
        return <WelcomeView 
            handleAnalyzeResume={handleAnalyzeResume} 
            isAnalyzing={isAnalyzing} 
            analysisError={analysisError}
            messages={messages}
            onSendMessage={handleSendMessage}
            isSending={isSending}
        />;
      case 'comparison':
        return <ComparisonView />;
      case 'explorer':
        return <ExplorerView 
            shortlist={shortlist} 
            handleShortlistToggle={handleShortlistToggle}
            setSelectedUniversity={setSelectedUniversity}
        />;
      case 'guide':
        return <ApplicationGuideView />;
      case 'shortlist':
        return <ShortlistView 
            shortlist={shortlist} 
            notes={notes}
            setNotes={setNotes}
            handleRemoveFromShortlist={handleRemoveFromShortlist}
        />;
      default:
        return <WelcomeView 
            handleAnalyzeResume={handleAnalyzeResume} 
            isAnalyzing={isAnalyzing} 
            analysisResult={analysisResult}
            analysisError={analysisError}
        />;
    }
  };

  return (
    <div className="relative min-h-screen">
      <Header activeView={view} setView={setView} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {renderView()}
      </main>
      <UniversityDetailModal 
        university={selectedUniversity}
        onClose={() => setSelectedUniversity(null)}
        onShortlist={handleShortlistToggle}
        isShortlisted={selectedUniversity ? shortlist.some(s => s.id === selectedUniversity.id) : false}
      />
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          onClick={() => setIsChatbotOpen(!isChatbotOpen)}
          className="bg-brand-medium text-white p-4 rounded-full shadow-lg hover:bg-brand-dark transition-transform transform hover:scale-110"
          aria-label="Open AI Chat Advisor"
        >
          <ChatBubbleIcon className="h-8 w-8" />
        </button>
      </div>
      {isChatbotOpen && (
        <Chatbot 
          onClose={() => setIsChatbotOpen(false)}
          universities={universitiesData}
          phdModels={phdModelsData}
        />
      )}
    </div>
  );
};

export default App;