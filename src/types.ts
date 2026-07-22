export interface AuthorInfo {
  name: string;
  title: string;
  institution: string;
  email?: string;
}

export interface PaperDetails {
  title: string;
  authors: AuthorInfo[];
  journal: string;
  year: number;
  volume: string;
  issue: string;
  pages: string;
  abstract: string;
  keywords: string[];
}

export interface SingleModelBenchmark {
  modelName: string;
  bleu1: number;
  bleu2: number;
  bleu3: number;
  bleu4: number;
  rougeL: number;
  meteor: number;
  isProposed?: boolean;
}

export interface HybridModelBenchmark {
  modelName: string;
  bleu1: number;
  bleu2: number;
  bleu3: number;
  bleu4: number;
  rougeL: number;
  meteor: number;
  isProposed?: boolean;
}

export interface EpochMetricPoint {
  epoch: number;
  avgBleuScore: number;
  matchWords: number;
  loss: number;
}

export interface ThresholdMetricPoint {
  threshold: number;
  precision: number;
  recall: number;
  accuracy: number;
}

export interface YoloObjectBox {
  label: string;
  confidence: number;
  color: string;
  // Percentage coordinates [x%, y%, width%, height%]
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SampleCaptionItem {
  id: string;
  title: string;
  category: 'Animals' | 'Sports & Action' | 'Nature & Outdoor' | 'People & Daily Life';
  imageUrl: string;
  predictedCaption: string;
  bleuScore: number;
  detectedObjects: string[];
  referenceCaptions: string[];
  vgg16FeatureDim: number;
  resNet50FeatureDim: number;
  yoloBoxes: YoloObjectBox[];
  biGruCaption: string;
  lstmCaption: string;
  selectedDecoder: 'BiGRU' | 'LSTM';
  meteorBiGru: number;
  meteorLstm: number;
}

export interface PipelineStage {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  category: 'Encoder' | 'Fusion' | 'Decoder' | 'Evaluation';
  description: string;
  keyFunctions: string[];
  outputType: string;
  bgColor: string;
  borderColor: string;
  badgeText: string;
}

export interface DatasetInfo {
  name: string;
  totalImages: number;
  trainingCount: number;
  testingCount: number;
  validationCount: number;
  captionsPerImage: number;
  imageResolution: string;
  avgSentenceLength: number;
  description: string;
}
