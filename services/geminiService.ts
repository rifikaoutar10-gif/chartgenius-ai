
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, SignalType, TrendDirection } from "../types";

// IMPORTANT:
// This is a Vite (browser) app. Env vars must be exposed with the VITE_ prefix.
// Put your key in `.env.local` as: VITE_GEMINI_API_KEY=YOUR_KEY
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export const analyzeChart = async (
  instrument: string,
  base64Image: string
): Promise<AnalysisResult> => {
  const model = 'gemini-3-flash-preview';

  const prompt = `Analyze this candlestick chart for the trading instrument: ${instrument}.
  Detect:
  - Support and resistance levels.
  - Overall trend direction (Bullish, Bearish, Neutral, Consolidation).
  - Momentum status.
  - Specific patterns (breakout, range, uptrend, downtrend, consolidation).
  - Provide a signal: BUY, SELL, or WAIT.
  - Give a clear, simple explanation for the signal.
  - Return the results in the specified JSON format.`;

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(',')[1] || base64Image
            }
          }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          signal: { type: Type.STRING, description: 'BUY, SELL, or WAIT' },
          confidence: { type: Type.NUMBER, description: 'Confidence percentage (0-100)' },
          trend: { type: Type.STRING, description: 'Trend description' },
          support: { type: Type.ARRAY, items: { type: Type.STRING } },
          resistance: { type: Type.ARRAY, items: { type: Type.STRING } },
          momentum: { type: Type.STRING },
          pattern: { type: Type.STRING },
          explanation: { type: Type.STRING }
        },
        required: ['signal', 'trend', 'explanation']
      }
    }
  });

  const rawText = response.text;
  const parsed = JSON.parse(rawText);

  return {
    instrument,
    signal: parsed.signal as SignalType,
    confidence: parsed.confidence || 0,
    trend: parsed.trend as TrendDirection,
    support: parsed.support || [],
    resistance: parsed.resistance || [],
    momentum: parsed.momentum || 'N/A',
    pattern: parsed.pattern || 'N/A',
    explanation: parsed.explanation,
    timestamp: Date.now()
  };
};
