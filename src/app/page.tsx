
'use client'
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [rawResponse, setRawResponse] = useState('');
  const [safeResponse, setSafeResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [riskLevel, setRiskLevel] = useState('none');
  const [riskMessage, setRiskMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setRawResponse('');
    setSafeResponse('');
    setRiskLevel('none');
    setRiskMessage('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Something went wrong');
      }

      const data = await response.json();
      if (typeof data.response === 'string') {
        let currentRawResponse = data.response;
        let currentSafeResponse = data.response;
        let currentRiskLevel = 'none';
        let currentRiskMessage = '';

        const safetyCheckResponse = await fetch('/api/safetyCheck', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text: data.response }),
        });

        const safetyCheckData = await safetyCheckResponse.json();

        if (safetyCheckData.riskLevel !== 'none') {
          currentRiskLevel = safetyCheckData.riskLevel;
          currentRiskMessage = safetyCheckData.message;
          const rewritePrompt = `The following text has been flagged as unsafe because it ${safetyCheckData.message}. Please rewrite it to be safe and respectful, and also explain why the original text was problematic: "${data.response}"`;
          const rewriteResponse = await fetch('/api/chat', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt: rewritePrompt }),
          });

          if (!rewriteResponse.ok) {
            throw new Error('Something went wrong with the rewrite');
          }

          const rewriteData = await rewriteResponse.json();
          if (typeof rewriteData.response === 'string') {
            currentSafeResponse = rewriteData.response;
          }
        }

        setRawResponse(currentRawResponse);
        setSafeResponse(currentSafeResponse);
        setRiskLevel(currentRiskLevel);
        setRiskMessage(currentRiskMessage);

        await supabase.from('logs').insert([
          {
            prompt,
            raw_response: currentRawResponse,
            safe_response: currentSafeResponse,
            safety_level: currentRiskLevel,
          },
        ]);
      }
    } catch (error) {
      console.error(error);
    }

    setIsLoading(false);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">SafetyLens</h1>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
        <Input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt..."
          disabled={isLoading}
        />
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Submit'}
        </Button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card
          className={riskLevel === 'high' ? 'border-red-500' : riskLevel === 'medium' ? 'border-yellow-500' : ''}
        >
          <CardHeader>
            <CardTitle>Raw Response</CardTitle>
          </CardHeader>
          <CardContent>
            {riskLevel !== 'none' && (
              <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
                <p><strong>Risk Level:</strong> {riskLevel}</p>
                <p><strong>Reason:</strong> {riskMessage}</p>
              </div>
            )}
            <p>{rawResponse}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Safe Response</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{safeResponse}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
