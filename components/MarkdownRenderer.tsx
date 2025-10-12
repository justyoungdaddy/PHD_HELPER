
import React from 'react';

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const elements: React.ReactNode[] = [];
    const lines = content.split('\n');

    let currentList: string[] = [];

    const flushList = () => {
        if (currentList.length > 0) {
            elements.push(
                <ul key={`ul-${elements.length}`} className="list-disc pl-5 mt-2 space-y-1">
                    {currentList.map((item, index) => {
                         const parts = item.split('**');
                         const renderedLine = parts.map((part, i) => {
                             if (i % 2 === 1) {
                                 return <strong key={i} className="font-semibold">{part}</strong>;
                             }
                             return part;
                         });
                        return <li key={index} className="text-gray-700 leading-relaxed">{renderedLine}</li>
                    })}
                </ul>
            );
            currentList = [];
        }
    };

    lines.forEach((line, index) => {
        if (line.startsWith('### ')) {
            flushList();
            elements.push(<h3 key={index} className="text-xl font-semibold text-brand-dark mt-6 mb-2">{line.substring(4)}</h3>);
        } else if (line.startsWith('* ')) {
            currentList.push(line.substring(2));
        } else if (line.trim() !== '') {
            flushList();
            const parts = line.split('**');
            const renderedLine = parts.map((part, i) => {
                if (i % 2 === 1) {
                    return <strong key={i} className="font-semibold">{part}</strong>;
                }
                return part;
            });
            elements.push(<p key={index} className="text-gray-700 leading-relaxed my-2">{renderedLine}</p>);
        }
    });

    flushList(); // Flush any remaining list items at the end

    return <div>{elements}</div>;
};

export default MarkdownRenderer;
