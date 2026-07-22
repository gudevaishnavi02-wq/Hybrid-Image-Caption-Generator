import React, { useState } from 'react';
import {
  Layers,
  Cpu,
  GitMerge,
  ArrowRight,
  CheckCircle2,
  Award,
  Sparkles,
  Zap,
  Box,
  FileText
} from 'lucide-react';
import { pipelineStages } from '../data/captionData';

export const PipelineArchitecture: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>(pipelineStages[0].id);

  const activeStage = pipelineStages.find(s => s.id === activeStageId) || pipelineStages[0];

  return (
    <div className="space-y-6">
      
      {/* Page Title Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
            <Layers className="w-3.5 h-3.5" />
            System Architecture
          </span>
        </div>
        <h2 className="text-xl font-bold text-slate-900">
          Encoder-Decoder Hybrid Model Pipeline Workflow
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          The proposed architecture integrates <strong>VGG16</strong>, <strong>ResNet50</strong>, and <strong>YOLO</strong> for tri-stream visual feature extraction, merges the feature vectors via concatenation & deduplication, and generates natural English descriptions using dual <strong>BiGRU</strong> & <strong>LSTM</strong> decoders selected by <strong>METEOR</strong> score evaluation.
        </p>
      </div>

      {/* Visual Workflow Flowchart Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {pipelineStages.map((stage, idx) => {
          const isActive = stage.id === activeStageId;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
                isActive
                  ? 'bg-white border-indigo-600 ring-2 ring-indigo-200 shadow-md scale-[1.02]'
                  : 'bg-white border-slate-200 hover:border-indigo-300 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                  isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  0{stage.stepNumber}
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {stage.category}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                {stage.title}
              </h3>

              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {stage.subtitle}
              </p>

              {idx < pipelineStages.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                  <ArrowRight className="w-5 h-5 fill-slate-300" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Detailed Stage Inspector Panel */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <span className="text-xs font-mono font-bold text-indigo-600 uppercase tracking-wider">
              Stage 0{activeStage.stepNumber} • {activeStage.category} Phase
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">
              {activeStage.title}
            </h3>
          </div>
          <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
            Output: {activeStage.outputType}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Description & Key Functions */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeStage.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Key Processing Functions & Algorithms
              </h4>
              <ul className="space-y-2">
                {activeStage.keyFunctions.map((fn, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Deep Tech Diagram Representation */}
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-5 text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono text-slate-400 font-semibold uppercase">
                Technical Specifications
              </span>
              <Cpu className="w-4 h-4 text-indigo-400" />
            </div>

            {activeStage.stepNumber === 1 && (
              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-indigo-400 font-bold">VGG16 Model</div>
                  <p className="text-slate-300 text-[11px]">16 Conv Layers • 4096-dim vector output</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-indigo-400 font-bold">ResNet50 Model</div>
                  <p className="text-slate-300 text-[11px]">50 Residual Layers • 2048-dim vector output</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-emerald-400 font-bold">YOLO Real-Time Detector</div>
                  <p className="text-slate-300 text-[11px]">Bounding boxes + Class probabilities + Confidence</p>
                </div>
              </div>
            )}

            {activeStage.stepNumber === 2 && (
              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-indigo-400 font-bold">Concatenation Matrix</div>
                  <p className="text-slate-300 text-[11px]">F = [F_vgg16 || F_resnet50 || F_yolo]</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-amber-400 font-bold">Duplicate Word Filter</div>
                  <p className="text-slate-300 text-[11px]">Removes repetitive visual labels & noise tokens</p>
                </div>
              </div>
            )}

            {activeStage.stepNumber === 3 && (
              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-indigo-400 font-bold">BiGRU Decoder Stream</div>
                  <p className="text-slate-300 text-[11px]">Forward & Backward sequence processing</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-emerald-400 font-bold">LSTM Decoder Stream</div>
                  <p className="text-slate-300 text-[11px]">Cell states with input, forget, and output gates</p>
                </div>
              </div>
            )}

            {activeStage.stepNumber === 4 && (
              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-emerald-400 font-bold">METEOR Score Maximization</div>
                  <p className="text-slate-300 text-[11px]">Optimal Caption = max(METEOR(BiGRU), METEOR(LSTM))</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-amber-400 font-bold">Final Benchmark Results</div>
                  <p className="text-slate-300 text-[11px]">BLEU-1: 0.67 • METEOR: 0.54 • ROUGE-L: 0.31</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
