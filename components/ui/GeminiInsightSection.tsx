import React from 'react';
import { GeminiFeature } from './GeminiFeature';

interface GeminiInsightSectionProps {
  conceptButtonText: string;
  conceptPrompt: string;
  analysisPrompt: string;
}

export const GeminiInsightSection: React.FC<GeminiInsightSectionProps> = ({
  conceptButtonText,
  conceptPrompt,
  analysisPrompt,
}) => (
  <div className="space-y-4">
    <GeminiFeature buttonText={conceptButtonText} prompt={conceptPrompt} />
    {analysisPrompt && <GeminiFeature buttonText="Analyze My Result" prompt={analysisPrompt} />}
  </div>
);
