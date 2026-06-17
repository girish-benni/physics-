import React from 'react';
import { CalculatorPanel } from './components/CalculatorPanel';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-brand-bg flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Solve the Matter: Physics
          </h1>
          <p className="text-lg text-brand-muted mt-2">
            Explore the mathematics behind Moduli of Elasticity, Surface Tension, and Viscosity.
          </p>
        </header>
        
        <ErrorBoundary>
          <CalculatorPanel />
        </ErrorBoundary>

        <footer className="text-center mt-8 text-sm text-brand-muted">
          <p>Enter values in any common unit for correct results. This tool uses standard definitions for Young's modulus, surface tension, and Newtonian viscosity.</p>
          <p className="mt-2">Enhanced with Google Gemini</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
