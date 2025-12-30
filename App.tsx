import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { ProposalView } from './components/ProposalView';
import { ProposalData, UserInput } from './types';
import { generateSolarProposal } from './services/geminiService';

enum View {
  LANDING,
  PROPOSAL
}

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.LANDING);
  const [proposalData, setProposalData] = useState<ProposalData | null>(null);
  const [userInput, setUserInput] = useState<UserInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleProposalGeneration = async (input: UserInput) => {
    setIsLoading(true);
    setUserInput(input); // Persist user input
    try {
      const data = await generateSolarProposal(input);
      setProposalData(data);
      setView(View.PROPOSAL);
    } catch (error) {
      console.error("Failed to generate proposal", error);
      alert("Failed to generate proposal. Please ensure API Key is valid and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setProposalData(null);
    setView(View.LANDING);
  };

  return (
    <>
      {view === View.LANDING && (
        <LandingPage 
          onProposalGenerated={handleProposalGeneration} 
          isLoading={isLoading} 
          initialData={userInput}
        />
      )}
      {view === View.PROPOSAL && proposalData && (
        <ProposalView data={proposalData} onBack={handleBack} />
      )}
    </>
  );
};

export default App;