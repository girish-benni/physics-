
import React, { useState, useCallback } from 'react';
import { generateGeminiResponse, GeminiError } from '../../services/geminiService';

interface GeminiFeatureProps {
  buttonText: string;
  prompt: string;
}

const SparkleIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0V6h-1a1 1 0 110-2h1V3a1 1 0 011-1zm-1 6a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1z" clipRule="evenodd" />
  </svg>
);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMarkdown(text: string): string {
  const escaped = escapeHtml(text);
  return escaped
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

export const GeminiFeature: React.FC<GeminiFeatureProps> = ({ buttonText, prompt }) => {
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const fetchExplanation = useCallback(async () => {
    if (!prompt) return;

    setIsLoading(true);
    setError('');
    
    try {
      const result = await generateGeminiResponse(prompt);
      setResponse(result);
    } catch (err: unknown) {
      if (err instanceof GeminiError) {
        setError(err.message);
      } else if (err instanceof Error) {
        setError(`An unexpected error occurred: ${err.message}`);
      } else {
        setError('An unknown error occurred while contacting Gemini.');
      }
      console.error('Gemini request failed:', err);
      setResponse('');
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  const handleToggle = () => {
    const newExpandedState = !isExpanded;
    setIsExpanded(newExpandedState);
    if(newExpandedState && !response && !isLoading) {
        fetchExplanation();
    }
  }

  return (
    <div>
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-brand-accent/50 text-brand-accent rounded-lg hover:bg-brand-accent/10 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        disabled={isLoading}
      >
        <SparkleIcon />
        <span>{isExpanded ? 'Hide AI Insight' : buttonText}</span>
      </button>

      {isExpanded && (
        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-brand-glass">
          {isLoading && <p className="text-brand-muted animate-pulse">Gemini is thinking...</p>}
          {error && <p className="text-red-400">Error: {error}</p>}
          {response && <div className="text-slate-300 whitespace-pre-wrap prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formatMarkdown(response) }}></div>}
        </div>
      )}
    </div>
  );
};
