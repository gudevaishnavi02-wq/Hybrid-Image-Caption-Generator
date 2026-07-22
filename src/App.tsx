import React, { useState } from 'react';
import { Header } from './components/Header';
import { InteractivePlayground } from './components/InteractivePlayground';
import { PipelineArchitecture } from './components/PipelineArchitecture';
import { BenchmarkDashboard } from './components/BenchmarkDashboard';
import { VisualResults } from './components/VisualResults';
import { PaperDetails } from './components/PaperDetails';

export default function App() {
  const [activeTab, setActiveTab] = useState<'demo' | 'architecture' | 'benchmarks' | 'samples' | 'paper'>('demo');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col selection:bg-indigo-600 selection:text-white relative overflow-x-hidden">
      
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        {activeTab === 'demo' && <InteractivePlayground />}
        {activeTab === 'architecture' && <PipelineArchitecture />}
        {activeTab === 'benchmarks' && <BenchmarkDashboard />}
        {activeTab === 'samples' && <VisualResults />}
        {activeTab === 'paper' && <PaperDetails />}
      </main>

      {/* Neat White Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-900">Hybrid Image Caption Generator</span>
          </div>
          <div className="text-slate-500 font-medium">
            Department of Computer Science & Engineering • KNRR, JNTUH University
          </div>
        </div>
      </footer>

    </div>
  );
}
