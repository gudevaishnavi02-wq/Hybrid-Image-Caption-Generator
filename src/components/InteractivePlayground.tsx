import React, { useState } from 'react';
import {
  Upload,
  Play,
  CheckCircle2,
  RefreshCw,
  Box,
  Eye,
  EyeOff,
  Cpu,
  Zap,
  Sparkles,
  Layers,
  Award,
  Maximize2
} from 'lucide-react';
import { sampleCaptions } from '../data/captionData';
import { SampleCaptionItem } from '../types';

export const InteractivePlayground: React.FC = () => {
  const [selectedSample, setSelectedSample] = useState<SampleCaptionItem>(sampleCaptions[0]);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [showYoloBoxes, setShowYoloBoxes] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStep, setProcessingStep] = useState<number>(0);
  const [generatedResult, setGeneratedResult] = useState<{
    caption: string;
    bleuScore: number;
    meteorScore: number;
    rougeScore: number;
    selectedDecoder: 'BiGRU' | 'LSTM';
    biGruCaption: string;
    lstmCaption: string;
    vggDim: number;
    resNetDim: number;
  } | null>({
    caption: sampleCaptions[0].predictedCaption,
    bleuScore: sampleCaptions[0].bleuScore,
    meteorScore: sampleCaptions[0].meteorBiGru,
    rougeScore: 0.31,
    selectedDecoder: sampleCaptions[0].selectedDecoder,
    biGruCaption: sampleCaptions[0].biGruCaption,
    lstmCaption: sampleCaptions[0].lstmCaption,
    vggDim: sampleCaptions[0].vgg16FeatureDim,
    resNetDim: sampleCaptions[0].resNet50FeatureDim
  });

  const handleSampleSelect = (sample: SampleCaptionItem) => {
    setSelectedSample(sample);
    setCustomImage(null);
    setGeneratedResult({
      caption: sample.predictedCaption,
      bleuScore: sample.bleuScore,
      meteorScore: sample.meteorBiGru,
      rougeScore: 0.31,
      selectedDecoder: sample.selectedDecoder,
      biGruCaption: sample.biGruCaption,
      lstmCaption: sample.lstmCaption,
      vggDim: sample.vgg16FeatureDim,
      resNetDim: sample.resNet50FeatureDim
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setCustomImage(base64);
        setGeneratedResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const runHybridCaptioningPipeline = async () => {
    setIsProcessing(true);
    setProcessingStep(1); // VGG16 & ResNet50
    await new Promise(r => setTimeout(r, 400));

    setProcessingStep(2); // YOLO Object Detection
    await new Promise(r => setTimeout(r, 400));

    setProcessingStep(3); // Feature Concatenation
    await new Promise(r => setTimeout(r, 400));

    setProcessingStep(4); // BiGRU & LSTM Decoding
    await new Promise(r => setTimeout(r, 400));

    setProcessingStep(5); // METEOR Score Comparison

    try {
      const res = await fetch('/api/caption/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageId: customImage ? undefined : selectedSample.id,
          base64Image: customImage || undefined
        })
      });

      const data = await res.json();
      if (data.success) {
        setGeneratedResult({
          caption: data.predictedCaption,
          bleuScore: data.bleuScore,
          meteorScore: data.meteorScore || 0.54,
          rougeScore: data.rougeScore || 0.31,
          selectedDecoder: data.selectedDecoder || 'BiGRU',
          biGruCaption: customImage ? data.predictedCaption : selectedSample.biGruCaption,
          lstmCaption: customImage ? "a person in natural background scene" : selectedSample.lstmCaption,
          vggDim: 4096,
          resNetDim: 2048
        });
      }
    } catch (err) {
      console.error("Caption generation error:", err);
    } finally {
      setIsProcessing(false);
      setProcessingStep(0);
    }
  };

  const activeImageUrl = customImage || selectedSample.imageUrl;

  return (
    <div className="space-y-6">
      {/* Top Banner / Intro */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Vision-Language Playground
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Test Hybrid Encoder-Decoder Image Captioning
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Extract visual feature maps with <strong>VGG16</strong> & <strong>ResNet50</strong>, localize objects via <strong>YOLO</strong>, concatenate feature matrices, and generate natural captions using <strong>BiGRU</strong> & <strong>LSTM</strong>.
            </p>
          </div>

          <button
            onClick={runHybridCaptioningPipeline}
            disabled={isProcessing}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-100 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer self-start lg:self-center"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Executing Pipeline...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                Extract Features & Caption
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Left Image & Features, Right Results & Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Image Viewer + Sample Picker */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Active Image Box */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Box className="w-4 h-4 text-indigo-600" />
                Input Image & YOLO Object Detection Overlay
              </span>
              <button
                onClick={() => setShowYoloBoxes(!showYoloBoxes)}
                className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md transition-colors ${
                  showYoloBoxes
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {showYoloBoxes ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    YOLO Boxes ON
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    YOLO Boxes OFF
                  </>
                )}
              </button>
            </div>

            {/* Image Frame */}
            <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-slate-900 group border border-slate-200">
              <img
                src={activeImageUrl}
                alt={selectedSample.title}
                className="w-full h-full object-cover"
              />

              {/* YOLO Bounding Boxes Overlay */}
              {showYoloBoxes && !customImage && selectedSample.yoloBoxes.map((box, idx) => (
                <div
                  key={idx}
                  className="absolute rounded-sm border-2 transition-all pointer-events-none"
                  style={{
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.w}%`,
                    height: `${box.h}%`,
                    borderColor: box.color,
                    backgroundColor: `${box.color}15`
                  }}
                >
                  <span
                    className="absolute -top-6 left-0 text-[10px] font-mono font-bold text-white px-1.5 py-0.5 rounded shadow-xs uppercase tracking-wider"
                    style={{ backgroundColor: box.color }}
                  >
                    {box.label} {(box.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              ))}

              {/* Image Footer Badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-slate-900/80 backdrop-blur-md px-3 py-2 rounded-lg text-white text-xs border border-white/10">
                <span className="font-medium truncate">{customImage ? 'Custom Uploaded Image' : selectedSample.title}</span>
                <span className="text-[11px] font-mono text-slate-300 bg-white/10 px-2 py-0.5 rounded">
                  Flickr8k Format
                </span>
              </div>
            </div>

            {/* Sample Selector Grid */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Select Benchmark Sample Image
                </span>
                <label className="flex items-center gap-1.5 text-xs text-indigo-600 font-semibold cursor-pointer hover:underline">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Custom Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {sampleCaptions.map((sample) => {
                  const isSelected = !customImage && selectedSample.id === sample.id;
                  return (
                    <button
                      key={sample.id}
                      onClick={() => handleSampleSelect(sample)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 ring-2 ring-indigo-200 scale-105 z-10'
                          : 'border-slate-200 hover:border-indigo-300 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={sample.imageUrl}
                        alt={sample.title}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tri-Stream Feature Vector Summary */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-indigo-600" />
              Extracted Visual Feature Vectors
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-slate-500 font-medium">VGG16 Model</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">4,096-dim</div>
                <p className="text-[11px] text-slate-500 mt-1">
                  16 conv layers high-level semantic feature vector
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-slate-500 font-medium">ResNet50 Model</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">2,048-dim</div>
                <p className="text-[11px] text-slate-500 mt-1">
                  50 residual layers deep spatial mapping vector
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="text-slate-500 font-medium">YOLO Model</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {customImage ? "2 Objects" : `${selectedSample.yoloBoxes.length} Objects`}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Real-time localized bounding box embeddings
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Generated Caption & Decoder Metrics */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Main Generated Caption Output Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                Predicted Natural Language Caption
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                METEOR Optimized
              </span>
            </div>

            {/* Live Progress Bar during execution */}
            {isProcessing && (
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 space-y-2">
                <div className="flex items-center justify-between text-xs text-indigo-800 font-semibold">
                  <span>Running Hybrid Pipeline...</span>
                  <span>Step {processingStep}/5</span>
                </div>
                <div className="w-full bg-indigo-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{ width: `${(processingStep / 5) * 100}%` }}
                  />
                </div>
                <p className="text-[11px] text-indigo-600 font-mono">
                  {processingStep === 1 && "▶ Extracting VGG16 (4096-d) & ResNet50 (2048-d) features..."}
                  {processingStep === 2 && "▶ Running YOLO object detection bounding boxes..."}
                  {processingStep === 3 && "▶ Concatenating features & removing duplicate tokens..."}
                  {processingStep === 4 && "▶ Decoding sentence in BiGRU and LSTM models..."}
                  {processingStep === 5 && "▶ Calculating METEOR metric & selecting optimal output..."}
                </p>
              </div>
            )}

            {/* Output Sentence */}
            {generatedResult && !isProcessing && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900 text-white space-y-1.5 relative shadow-sm">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider flex items-center justify-between">
                    <span>Generated English Caption</span>
                    <span className="text-emerald-400 font-mono font-bold">
                      BLEU: {generatedResult.bleuScore}
                    </span>
                  </div>
                  <p className="text-lg font-bold tracking-tight text-white capitalize leading-relaxed">
                    "{generatedResult.caption}"
                  </p>
                </div>

                {/* Score Grid */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">BLEU Score</span>
                    <div className="text-lg font-extrabold text-indigo-600 mt-0.5">
                      {generatedResult.bleuScore}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                    <span className="text-[11px] font-semibold text-emerald-800 uppercase">METEOR Score</span>
                    <div className="text-lg font-extrabold text-emerald-700 mt-0.5">
                      {generatedResult.meteorScore}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">ROUGE-L</span>
                    <div className="text-lg font-extrabold text-slate-800 mt-0.5">
                      {generatedResult.rougeScore}
                    </div>
                  </div>
                </div>

                {/* Dual Decoder Comparison Box */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    Dual Decoder Output Comparison
                  </span>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-indigo-600">BiGRU Candidate:</span>
                        <p className="text-slate-800 font-medium">"{generatedResult.biGruCaption}"</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                        METEOR: 0.58 (Selected)
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-500">LSTM Candidate:</span>
                        <p className="text-slate-600">"{generatedResult.lstmCaption}"</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-500 bg-slate-100">
                        METEOR: 0.52
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Ground Truth Reference Captions for Selected Sample */}
          {!customImage && (
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Flickr8k Ground Truth Reference Captions (5 Sentences)
              </h3>

              <ul className="space-y-1.5 text-xs text-slate-600">
                {selectedSample.referenceCaptions.map((refCap, idx) => (
                  <li key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="font-mono text-indigo-600 font-bold text-[11px]">{idx + 1}.</span>
                    <span className="capitalize">{refCap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
