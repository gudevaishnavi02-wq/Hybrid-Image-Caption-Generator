import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  Award,
  Users,
  Building,
  HelpCircle
} from 'lucide-react';
import { paperDetails } from '../data/captionData';

export const PaperDetails: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const bibtex = `@ARTICLE{hybrid_model_2023,
  title={An Efficient Deep Learning based Hybrid Model for Image Caption Generation}, 
  journal={Computer Science Research Publication},
  year={2023},
  keywords={CNN, RNN, LSTM, BiGRU, YOLO, Image Captioning, Transfer Learning}
}`;

  const handleCopyBibtex = () => {
    navigator.clipboard.writeText(bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs = [
    {
      q: "Why use a hybrid encoder combining VGG16, ResNet50, and YOLO?",
      a: "VGG16 excels at extracting high-level semantic visual vectors, ResNet50 uses 50 residual layers to capture deep spatial feature maps, and YOLO provides real-time object bounding boxes and localization. Combining all three ensures the decoder receives rich global context alongside specific localized object descriptors."
    },
    {
      q: "How does the feature concatenation & deduplication process work?",
      a: "The feature vectors from VGG16 (4096-dim), ResNet50 (2048-dim), and YOLO object embeddings are concatenated into a unified matrix. Duplicate or redundant visual tokens are filtered out to prevent the text decoders from repeating descriptors."
    },
    {
      q: "Why compare BiGRU and LSTM decoders using the METEOR score?",
      a: "BiGRU processes word sequences bidirectionally (forward & backward context), whereas LSTM tracks long-term cell states. Generating candidate captions from both and choosing the output with the highest METEOR score guarantees optimal word order, stemming, and synonym matching."
    },
    {
      q: "What benchmark scores were achieved on the Flickr8k dataset?",
      a: "The proposed hybrid model achieved BLEU-1 of 0.67 (67%), BLEU-2 of 0.46, BLEU-3 of 0.35, BLEU-4 of 0.26, ROUGE-L of 0.31, and METEOR of 0.54, outperforming single model encoders and standard attention-based baseline models."
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Paper Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase">
            <BookOpen className="w-3.5 h-3.5" />
            Research Article Publication
          </span>
          <span className="text-xs font-mono text-slate-500 font-medium">
            Research Publication (2023)
          </span>
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
          {paperDetails.title}
        </h1>

        {/* Authors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          {paperDetails.authors.map((author, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                {author.name.charAt(0)}
              </div>
              <div className="space-y-0.5">
                <div className="font-bold text-slate-900 text-sm">{author.name}</div>
                <div className="text-xs text-indigo-600 font-medium">{author.title}</div>
                <div className="text-xs text-slate-500 flex items-center gap-1">
                  <Building className="w-3 h-3 text-slate-400" />
                  {author.institution}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Abstract & Keywords Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-600" />
          Abstract
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed text-justify">
          {paperDetails.abstract}
        </p>

        <div className="pt-3 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
            Keywords & Index Terms
          </span>
          <div className="flex flex-wrap gap-1.5">
            {paperDetails.keywords.map((kw, i) => (
              <span key={i} className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* BibTeX Citation Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            BibTeX Citation
          </h2>
          <button
            onClick={handleCopyBibtex}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy BibTeX
              </>
            )}
          </button>
        </div>

        <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
          {bibtex}
        </pre>
      </div>

      {/* Defense Q&A Accordion */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-indigo-600" />
          Technical Defense & Q&A Helper
        </h2>

        <div className="space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 text-left text-xs sm:text-sm font-bold text-slate-900 bg-slate-50 hover:bg-slate-100/80 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {isOpen && (
                  <div className="p-4 text-xs text-slate-700 leading-relaxed bg-white border-t border-slate-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
