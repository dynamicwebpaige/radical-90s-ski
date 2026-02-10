
import React, { useState, useEffect } from 'react';
import { AppStep, AppState } from './types';
import Header from './components/Header';
import IntroView from './components/IntroView';
import CaptureView from './components/CaptureView';
import VoiceView from './components/VoiceView';
import GeneratingView from './components/GeneratingView';
import ResultView from './components/ResultView';
import { transformUserImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    step: AppStep.INTRO,
    userPhoto: null,
    selectedGear: null,
    generatedImageUrl: null,
  });

  const nextStep = () => {
    setState(prev => {
      const steps = Object.values(AppStep);
      const currentIndex = steps.indexOf(prev.step);
      return { ...prev, step: steps[currentIndex + 1] || prev.step };
    });
  };

  const reset = () => {
    setState({
      step: AppStep.INTRO,
      userPhoto: null,
      selectedGear: null,
      generatedImageUrl: null,
    });
  };

  const handlePhotoCaptured = (photo: string) => {
    setState(prev => ({ ...prev, userPhoto: photo }));
    nextStep();
  };

  const handleGearSelected = (gear: string) => {
    setState(prev => ({ ...prev, selectedGear: gear, step: AppStep.GENERATING }));
  };

  useEffect(() => {
    if (state.step === AppStep.GENERATING && state.userPhoto && state.selectedGear) {
      const runGeneration = async () => {
        const result = await transformUserImage(state.userPhoto!, state.selectedGear!);
        setState(prev => ({ 
          ...prev, 
          generatedImageUrl: result, 
          step: result ? AppStep.RESULT : AppStep.INTRO 
        }));
      };
      runGeneration();
    }
  }, [state.step, state.userPhoto, state.selectedGear]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
      <div className="w-full max-w-4xl bg-[#33faff] retro-border relative overflow-hidden flex flex-col min-h-[600px]">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-32 h-32 zigzag opacity-20 -rotate-12 transform translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 left-0 w-48 h-12 bg-[#ffff00] rotate-45 transform -translate-x-16 translate-y-16"></div>

        <Header />
        
        <main className="flex-1 p-6 relative z-10">
          {state.step === AppStep.INTRO && <IntroView onStart={nextStep} />}
          {state.step === AppStep.CAPTURE && <CaptureView onCapture={handlePhotoCaptured} />}
          {state.step === AppStep.VOICE_INTERACTION && (
            <VoiceView onGearSelected={handleGearSelected} />
          )}
          {state.step === AppStep.GENERATING && <GeneratingView />}
          {state.step === AppStep.RESULT && (
            <ResultView imageUrl={state.generatedImageUrl} onReset={reset} />
          )}
        </main>

        <footer className="bg-black text-white p-2 text-center text-xs bungee-font">
          &copy; 1993 BAYSIDE TECHNOLOGIES - TOTALLY TUBULAR!
        </footer>
      </div>
    </div>
  );
};

export default App;
