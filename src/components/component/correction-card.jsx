import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Volume2 } from 'lucide-react';

const GrammarCorrection = ({ correction, error, onAccept, onDismiss }) => {
  // Parse the error explanations from the error string
  const parseExplanations = (errorText) => {
    if (!errorText) return [];
    const explanationSection = errorText.split('**Errors Explained:**')[1];
    if (!explanationSection) return [];
    
    return explanationSection
      .trim()
      .split('\n')
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .filter(line => line.length > 0);
  };

  const explanations = parseExplanations(error);

  // Function to handle text-to-speech
  const speakText = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(correction);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <Card className="w-full bg-white shadow-lg rounded-lg overflow-hidden border border-gray-100">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 p-4">
        <CardTitle className="text-lg font-medium text-gray-800">
          Suggested Correction
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Corrected Text Section */}
        <div className="bg-green-50 rounded-lg p-4 border border-green-100">
          <p className="text-green-800 font-medium mb-2">Corrected Version</p>
          <p className="text-gray-700 text-base">{correction}</p>
          <Button
            variant="ghost"
            size="sm"
            className="mt-2 text-cyan-600 hover:text-cyan-700"
            onClick={speakText}
          >
            <Volume2 className="h-4 w-4 mr-2" />
            Listen
          </Button>
        </div>

        {/* Error Explanations Section */}
        {explanations.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
            <p className="text-gray-700 font-medium mb-2">Error Details</p>
            <ul className="space-y-2">
              {explanations.map((explanation, index) => (
                <li key={index} className="flex items-start text-gray-600 text-sm">
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-400 mt-1.5 mr-2" />
                  {explanation}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-2">
          <Button
            className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white shadow-md shadow-cyan-500/30 transition-all"
            onClick={onAccept}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Accept Correction
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
            onClick={onDismiss}
          >
            <XCircle className="h-4 w-4 mr-2" />
            Dismiss
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default GrammarCorrection;