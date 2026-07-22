import React, { useState } from 'react';
import {
  Image as ImageIcon,
  CheckCircle2,
  Tag,
  Award,
  BookOpen,
  X,
  Search,
  SlidersHorizontal
} from 'lucide-react';
import { sampleCaptions, datasetSummary } from '../data/captionData';
import { SampleCaptionItem } from '../types';

export const VisualResults: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedModalSample, setSelectedModalSample] = useState<SampleCaptionItem | null>(null);

  const categories = ['All', 'Animals', 'Sports & Action', 'People & Daily Life'];

  const filteredSamples = activeCategory === 'All'
    ? sampleCaptions
    : sampleCaptions.filter(s => s.category === activeCategory);

  return (
    <div className="space-y-6">
      
      {/* Dataset & Visual Gallery Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
            <BookOpen className="w-3.5 h-3.5" />
            Dataset & Sample Results
          </span>
        </div>
        <h2 className="text-xl font-bold text-slate-900">
          Flickr8k Benchmark Dataset & Generated Image Captions
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Visual qualitative results (Fig. 5) demonstrating natural language textual descriptions produced by the proposed hybrid model alongside BLEU scores and reference ground truth validation sentences.
        </p>
      </div>

      {/* Dataset Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-semibold text-slate-500 uppercase">Total Images</span>
          <div className="text-xl font-extrabold text-indigo-600 mt-1">
            {datasetSummary.totalImages.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">Flickr8k Benchmark</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-semibold text-slate-500 uppercase">Train / Test Split</span>
          <div className="text-xl font-extrabold text-slate-900 mt-1">
            6,000 / 2,000
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">Images split</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-semibold text-slate-500 uppercase">Captions Per Image</span>
          <div className="text-xl font-extrabold text-emerald-600 mt-1">
            5 Sentences
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">Ground truth references</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs text-center">
          <span className="text-xs font-semibold text-slate-500 uppercase">Avg Sentence Length</span>
          <div className="text-xl font-extrabold text-blue-600 mt-1">
            {datasetSummary.avgSentenceLength} Words
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">In English language</p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1 mr-1">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filter:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sample Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSamples.map((sample) => (
          <div
            key={sample.id}
            onClick={() => setSelectedModalSample(sample)}
            className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all cursor-pointer hover:border-indigo-300 flex flex-col"
          >
            {/* Image Thumbnail */}
            <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-900">
              <img
                src={sample.imageUrl}
                alt={sample.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-white border border-white/10">
                {sample.category}
              </div>

              <div className="absolute top-3 right-3 bg-emerald-600 text-white font-mono font-bold text-xs px-2.5 py-1 rounded-md shadow-sm">
                BLEU: {sample.bleuScore}
              </div>
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {sample.title}
                </h3>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 mt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                    Predicted Caption
                  </span>
                  <p className="text-xs font-bold text-slate-900 italic">
                    "{sample.predictedCaption}"
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <Tag className="w-3.5 h-3.5 text-indigo-500" />
                  {sample.detectedObjects.join(', ')}
                </div>
                <span className="text-indigo-600 font-semibold hover:underline">
                  View References →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Dialog for Ground Truth References */}
      {selectedModalSample && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                  <ImageIcon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {selectedModalSample.title}
                  </h3>
                  <span className="text-xs text-slate-500">{selectedModalSample.category} • Flickr8k Dataset</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedModalSample(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="aspect-4/3 rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                <img
                  src={selectedModalSample.imageUrl}
                  alt={selectedModalSample.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-900 text-white space-y-1">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center justify-between">
                    <span>Proposed Hybrid Output</span>
                    <span className="font-mono">BLEU: {selectedModalSample.bleuScore}</span>
                  </span>
                  <p className="text-sm font-bold text-white capitalize">
                    "{selectedModalSample.predictedCaption}"
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 space-y-1 text-xs">
                  <div className="font-semibold text-indigo-900">Detected Objects (YOLO):</div>
                  <div className="flex flex-wrap gap-1">
                    {selectedModalSample.detectedObjects.map((obj, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-white text-indigo-700 font-mono text-[11px] border border-indigo-200">
                        {obj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Reference Sentences */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                5 Reference Ground Truth Sentences (Flickr8k Annotations)
              </h4>

              <ul className="space-y-1.5 text-xs text-slate-700">
                {selectedModalSample.referenceCaptions.map((ref, idx) => (
                  <li key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2">
                    <span className="font-mono font-bold text-indigo-600">{idx + 1}.</span>
                    <span className="capitalize">{ref}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
