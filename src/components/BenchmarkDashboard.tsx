import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Award,
  Layers,
  HelpCircle,
  Table as TableIcon
} from 'lucide-react';
import {
  singleModelBenchmarks,
  hybridModelBenchmarks,
  epochTrainingData,
  thresholdMetricsData
} from '../data/captionData';

export const BenchmarkDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'single' | 'hybrid' | 'training' | 'threshold'>('single');

  return (
    <div className="space-y-6">
      
      {/* Dashboard Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                <Award className="w-3.5 h-3.5" />
                Experimental Benchmark Evaluation
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Quantitative Metrics & State-of-the-Art Comparisons
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Performance evaluation using <strong>BLEU-1 to BLEU-4</strong>, <strong>METEOR</strong>, and <strong>ROUGE-L</strong> scores on the benchmark <strong>Flickr8k dataset</strong> across single models, hybrid models, and epoch loss convergence curves.
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="flex items-center gap-3 self-start md:self-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="text-[10px] font-bold text-emerald-800 uppercase">Top BLEU-1</div>
              <div className="text-xl font-black text-emerald-700">0.67</div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-center">
              <div className="text-[10px] font-bold text-indigo-800 uppercase">Top METEOR</div>
              <div className="text-xl font-black text-indigo-700">0.54</div>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-center">
              <div className="text-[10px] font-bold text-blue-800 uppercase">ROUGE-L</div>
              <div className="text-xl font-black text-blue-700">0.31</div>
            </div>
          </div>
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('single')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'single'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Table I: Single Model Comparison
        </button>

        <button
          onClick={() => setActiveTab('hybrid')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'hybrid'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Layers className="w-4 h-4" />
          Table II: Hybrid Model Comparison
        </button>

        <button
          onClick={() => setActiveTab('training')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'training'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Epochs vs BLEU & Loss Curve
        </button>

        <button
          onClick={() => setActiveTab('threshold')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'threshold'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Award className="w-4 h-4" />
          Precision / Recall / Accuracy Curves
        </button>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
        
        {/* TAB 1: Single Model Comparison */}
        {activeTab === 'single' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Single Model Encoders vs. Proposed Hybrid Model (Table I)
                </h3>
                <p className="text-xs text-slate-500">
                  Evaluating individual pretrained CNN encoders (Inception V3, VGG16, ResNet50, VGG19) against the proposed VGG16+ResNet50+YOLO hybrid model.
                </p>
              </div>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={singleModelBenchmarks} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="modelName" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} />
                  <YAxis domain={[0, 0.8]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="bleu1" name="BLEU-1" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="bleu2" name="BLEU-2" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="bleu3" name="BLEU-3" fill="#818cf8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="bleu4" name="BLEU-4" fill="#a5b4fc" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="meteor" name="METEOR" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="rougeL" name="ROUGE-L" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Table I Data View */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-left text-slate-700">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Encoder Model</th>
                    <th className="px-4 py-3">BLEU-1</th>
                    <th className="px-4 py-3">BLEU-2</th>
                    <th className="px-4 py-3">BLEU-3</th>
                    <th className="px-4 py-3">BLEU-4</th>
                    <th className="px-4 py-3">ROUGE-L</th>
                    <th className="px-4 py-3">METEOR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {singleModelBenchmarks.map((row, idx) => (
                    <tr
                      key={idx}
                      className={row.isProposed ? 'bg-emerald-50/80 font-bold text-emerald-950' : 'hover:bg-slate-50/80'}
                    >
                      <td className="px-4 py-3 font-sans font-medium flex items-center gap-2">
                        {row.modelName}
                        {row.isProposed && (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-600 text-white font-bold uppercase">
                            Proposed
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">{row.bleu1.toFixed(2)}</td>
                      <td className="px-4 py-3">{row.bleu2.toFixed(2)}</td>
                      <td className="px-4 py-3">{row.bleu3.toFixed(2)}</td>
                      <td className="px-4 py-3">{row.bleu4.toFixed(2)}</td>
                      <td className="px-4 py-3">{row.rougeL.toFixed(2)}</td>
                      <td className="px-4 py-3 text-indigo-600 font-bold">{row.meteor.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Hybrid Model Comparison */}
        {activeTab === 'hybrid' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Comparative Analysis with State-of-the-Art Hybrid Models (Table II)
                </h3>
                <p className="text-xs text-slate-500">
                  Benchmarking against DenseNet, ResNet, VGG with Attention & LSTM architectures from literature.
                </p>
              </div>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hybridModelBenchmarks} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="modelName" tick={{ fontSize: 10, fill: '#64748b' }} interval={0} angle={-15} textAnchor="end" />
                  <YAxis domain={[0, 0.8]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="bleu1" name="BLEU-1" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="bleu4" name="BLEU-4" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="meteor" name="METEOR" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Table II Data View */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-left text-slate-700">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Hybrid Model Architecture</th>
                    <th className="px-4 py-3">BLEU-1</th>
                    <th className="px-4 py-3">BLEU-2</th>
                    <th className="px-4 py-3">BLEU-3</th>
                    <th className="px-4 py-3">BLEU-4</th>
                    <th className="px-4 py-3">ROUGE-L</th>
                    <th className="px-4 py-3">METEOR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {hybridModelBenchmarks.map((row, idx) => (
                    <tr
                      key={idx}
                      className={row.isProposed ? 'bg-emerald-50/80 font-bold text-emerald-950' : 'hover:bg-slate-50/80'}
                    >
                      <td className="px-4 py-3 font-sans font-medium flex items-center gap-2">
                        {row.modelName}
                        {row.isProposed && (
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-600 text-white font-bold uppercase">
                            Proposed
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">{(row.bleu1 > 1 ? row.bleu1 / 100 : row.bleu1).toFixed(2)}</td>
                      <td className="px-4 py-3">{(row.bleu2 > 1 ? row.bleu2 / 100 : row.bleu2).toFixed(2)}</td>
                      <td className="px-4 py-3">{(row.bleu3 > 1 ? row.bleu3 / 100 : row.bleu3).toFixed(2)}</td>
                      <td className="px-4 py-3">{(row.bleu4 > 1 ? row.bleu4 / 100 : row.bleu4).toFixed(2)}</td>
                      <td className="px-4 py-3">{(row.rougeL > 1 ? row.rougeL / 100 : row.rougeL).toFixed(2)}</td>
                      <td className="px-4 py-3 text-indigo-600 font-bold">{(row.meteor > 1 ? row.meteor / 100 : row.meteor).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Epoch Training Metrics */}
        {activeTab === 'training' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Average BLEU Score & Match Words vs. Training Epochs
                </h3>
                <p className="text-xs text-slate-500">
                  Tracking training progression across 50 epochs, reaching a peak BLEU score of 0.58.
                </p>
              </div>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={epochTrainingData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="epoch" name="Epochs" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis domain={[0.3, 0.8]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="avgBleuScore" name="Avg BLEU Score" stroke="#4f46e5" strokeWidth={3} dot={{ r: 5 }} />
                  <Line type="monotone" dataKey="matchWords" name="Match Words Score" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} />
                  <Line type="monotone" dataKey="loss" name="Training Loss" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* TAB 4: Precision / Recall / Accuracy */}
        {activeTab === 'threshold' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Model Precision, Recall & Accuracy Curves Across Thresholds
                </h3>
                <p className="text-xs text-slate-500">
                  Overall Precision: 68.14% • Recall: 64.06% • Accuracy: 67.05%.
                </p>
              </div>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={thresholdMetricsData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="threshold" name="Threshold" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis domain={[0, 1.1]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="precision" name="Precision (68.14%)" stroke="#3b82f6" strokeWidth={3} />
                  <Line type="monotone" dataKey="recall" name="Recall (64.06%)" stroke="#10b981" strokeWidth={3} />
                  <Line type="monotone" dataKey="accuracy" name="Accuracy (67.05%)" stroke="#f59e0b" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
