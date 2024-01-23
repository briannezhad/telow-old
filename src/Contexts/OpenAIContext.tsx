import React, { createContext, useContext, ReactNode } from 'react';
import OpenAI from 'openai';

// Define the type for the context value
interface OpenAIContextValue {
    openai: any;
}

// Create a Context for the OpenAI service
const OpenAIContext = createContext<OpenAIContextValue | null>(null);

export const useOpenAI = (): any => {
    const context = useContext(OpenAIContext);
    if (!context) {
        throw new Error('useOpenAI must be used within an OpenAIProvider');
    }
    return context.openai || new OpenAI();
};

interface OpenAIProviderProps {
    children: ReactNode;
}

export const OpenAIProvider: React.FC<OpenAIProviderProps> = ({ children }) => {
    const openAIKey = process.env.REACT_APP_OPENAI_API_KEY; // Ensure this is set in your environment

    const openai = new OpenAI({
        apiKey: openAIKey,
        dangerouslyAllowBrowser: true
    });

    return (
        <OpenAIContext.Provider value={{ openai }}>
            {children}
        </OpenAIContext.Provider>
    );
};
