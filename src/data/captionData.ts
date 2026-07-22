import {
  PaperDetails,
  SingleModelBenchmark,
  HybridModelBenchmark,
  EpochMetricPoint,
  ThresholdMetricPoint,
  SampleCaptionItem,
  PipelineStage,
  DatasetInfo
} from '../types';

export const paperDetails: PaperDetails = {
  title: "An Efficient Deep Learning based Hybrid Model for Image Caption Generation",
  authors: [
    {
      name: "Research Author",
      title: "Research Scholar",
      institution: "Department of Computer Science and Engineering, KNRR, JNTUH University",
      email: "research@jntuh.ac.in"
    },
    {
      name: "Faculty Advisor",
      title: "Faculty",
      institution: "Department of Computer Science & Engineering, KNRR, JNTUH University",
      email: "faculty@jntuh.ac.in"
    }
  ],
  journal: "Research Publication",
  year: 2023,
  volume: "14",
  issue: "3",
  pages: "231-237",
  abstract: "Image captioning plays a significant role in computer vision and natural language processing by automatically describing an image into a natural language sentence. Generating suitable image descriptions is challenging as it requires object detection, localization, and semantic relationship modeling in human-understandable English. In this paper, we propose an encoder-decoder based hybrid image captioning approach using VGG16, ResNet50, and YOLO for feature extraction and object detection, combined with BiGRU and LSTM for language decoding. Features extracted from VGG16, ResNet50, and YOLO are concatenated into a unified representation with duplicate feature elimination. The output captions from BiGRU and LSTM are evaluated using the METEOR metric to select the optimal textual description. The proposed model achieves state-of-the-art results on the Flickr8k benchmark dataset with BLEU-1 of 0.67, METEOR of 0.54, and ROUGE-L of 0.31.",
  keywords: [
    "Convolutional Neural Network (CNN)",
    "Recurrent Neural Network (RNN)",
    "Long Short-Term Memory (LSTM)",
    "Bidirectional GRU (BiGRU)",
    "YOLO Object Detection",
    "Transfer Learning",
    "VGG16",
    "ResNet50",
    "Flickr8k Dataset",
    "METEOR Evaluation"
  ]
};

export const singleModelBenchmarks: SingleModelBenchmark[] = [
  {
    modelName: "Inception V3",
    bleu1: 0.65,
    bleu2: 0.43,
    bleu3: 0.29,
    bleu4: 0.17,
    rougeL: 0.21,
    meteor: 0.41
  },
  {
    modelName: "VGG16",
    bleu1: 0.66,
    bleu2: 0.38,
    bleu3: 0.30,
    bleu4: 0.16,
    rougeL: 0.23,
    meteor: 0.22
  },
  {
    modelName: "ResNet50",
    bleu1: 0.56,
    bleu2: 0.31,
    bleu3: 0.18,
    bleu4: 0.12,
    rougeL: 0.27,
    meteor: 0.51
  },
  {
    modelName: "VGG19",
    bleu1: 0.61,
    bleu2: 0.35,
    bleu3: 0.28,
    bleu4: 0.18,
    rougeL: 0.21,
    meteor: 0.22
  },
  {
    modelName: "Proposed Hybrid Model (VGG16+ResNet50+YOLO + BiGRU/LSTM)",
    bleu1: 0.67,
    bleu2: 0.46,
    bleu3: 0.35,
    bleu4: 0.26,
    rougeL: 0.31,
    meteor: 0.54,
    isProposed: true
  }
];

export const hybridModelBenchmarks: HybridModelBenchmark[] = [
  {
    modelName: "Densenet169 + LSTM [34]",
    bleu1: 0.6373,
    bleu2: 0.4500,
    bleu3: 0.3087,
    bleu4: 0.2113,
    rougeL: 0.4641,
    meteor: 0.1995
  },
  {
    modelName: "Resnet101 + LSTM [35]",
    bleu1: 0.6277,
    bleu2: 0.4411,
    bleu3: 0.3062,
    bleu4: 0.2110,
    rougeL: 0.4354,
    meteor: 0.1879
  },
  {
    modelName: "VGG-16 + LSTM [36]",
    bleu1: 0.6056,
    bleu2: 0.4198,
    bleu3: 0.2866,
    bleu4: 0.1951,
    rougeL: 0.4482,
    meteor: 0.1904
  },
  {
    modelName: "Densenet121 + Attention + LSTM [34]",
    bleu1: 0.6500,
    bleu2: 0.4699,
    bleu3: 0.3283,
    bleu4: 0.2256,
    rougeL: 0.4757,
    meteor: 0.2044
  },
  {
    modelName: "ResNet152 + Attention + LSTM [37]",
    bleu1: 0.6526,
    bleu2: 0.4755,
    bleu3: 0.3372,
    bleu4: 0.2367,
    rougeL: 0.4754,
    meteor: 0.2094
  },
  {
    modelName: "VGG-16 + Attention + LSTM [36]",
    bleu1: 0.6381,
    bleu2: 0.4577,
    bleu3: 0.3235,
    bleu4: 0.2255,
    rougeL: 0.4672,
    meteor: 0.2019
  },
  {
    modelName: "Proposed Hybrid Model (VGG16+ResNet50+YOLO + BiGRU/LSTM)",
    bleu1: 0.6700,
    bleu2: 0.4600,
    bleu3: 0.3500,
    bleu4: 0.2600,
    rougeL: 0.3100,
    meteor: 0.5400,
    isProposed: true
  }
];

export const epochTrainingData: EpochMetricPoint[] = [
  { epoch: 5, avgBleuScore: 0.500, matchWords: 0.400, loss: 0.75 },
  { epoch: 10, avgBleuScore: 0.560, matchWords: 0.555, loss: 0.52 },
  { epoch: 15, avgBleuScore: 0.550, matchWords: 0.450, loss: 0.38 },
  { epoch: 20, avgBleuScore: 0.560, matchWords: 0.480, loss: 0.28 },
  { epoch: 25, avgBleuScore: 0.570, matchWords: 0.520, loss: 0.22 },
  { epoch: 30, avgBleuScore: 0.580, matchWords: 0.560, loss: 0.18 },
  { epoch: 35, avgBleuScore: 0.550, matchWords: 0.490, loss: 0.15 },
  { epoch: 40, avgBleuScore: 0.560, matchWords: 0.510, loss: 0.12 },
  { epoch: 45, avgBleuScore: 0.570, matchWords: 0.540, loss: 0.10 },
  { epoch: 50, avgBleuScore: 0.580, matchWords: 0.575, loss: 0.08 }
];

export const thresholdMetricsData: ThresholdMetricPoint[] = [
  { threshold: 0.0, precision: 0.500, recall: 1.000, accuracy: 0.500 },
  { threshold: 0.1, precision: 0.500, recall: 1.000, accuracy: 0.500 },
  { threshold: 0.2, precision: 0.550, recall: 0.980, accuracy: 0.530 },
  { threshold: 0.3, precision: 0.620, recall: 0.880, accuracy: 0.610 },
  { threshold: 0.4, precision: 0.720, recall: 0.780, accuracy: 0.675 },
  { threshold: 0.5, precision: 0.681, recall: 0.641, accuracy: 0.671 },
  { threshold: 0.6, precision: 0.850, recall: 0.420, accuracy: 0.620 },
  { threshold: 0.7, precision: 0.920, recall: 0.220, accuracy: 0.550 },
  { threshold: 0.8, precision: 1.000, recall: 0.080, accuracy: 0.510 },
  { threshold: 0.9, precision: 1.000, recall: 0.000, accuracy: 0.500 }
];

export const datasetSummary: DatasetInfo = {
  name: "Flickr8k Benchmark Dataset",
  totalImages: 8000,
  trainingCount: 6000,
  testingCount: 2000,
  validationCount: 1000,
  captionsPerImage: 5,
  imageResolution: "256x500 to 500x500 px",
  avgSentenceLength: 12,
  description: "Flickr8k contains 8,000 images with 5 manually labeled natural language English reference captions per image, serving as the standard dataset for object identification and semantic description evaluation."
};

export const sampleCaptions: SampleCaptionItem[] = [
  {
    id: "sample-1",
    title: "Brown Puppy in Snow",
    category: "Animals",
    imageUrl: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800",
    predictedCaption: "a brown puppy is walking in snow",
    bleuScore: 75,
    detectedObjects: ["puppy", "snow", "outdoor"],
    referenceCaptions: [
      "a brown puppy walking through cold snow",
      "a young brown dog playing in deep white snow",
      "a small canine strolling on snow covered field",
      "brown puppy marching across fresh powder snow",
      "dog walking outside during winter snowfall"
    ],
    vgg16FeatureDim: 4096,
    resNet50FeatureDim: 2048,
    yoloBoxes: [
      { label: "puppy", confidence: 0.94, color: "#3b82f6", x: 25, y: 35, w: 45, h: 50 },
      { label: "snow", confidence: 0.98, color: "#10b981", x: 0, y: 0, w: 100, h: 100 }
    ],
    biGruCaption: "a brown puppy walking in snow",
    lstmCaption: "a brown dog is walking through snow",
    selectedDecoder: "BiGRU",
    meteorBiGru: 0.58,
    meteorLstm: 0.52
  },
  {
    id: "sample-2",
    title: "Skateboarder Mid-Air",
    category: "Sports & Action",
    imageUrl: "https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&q=80&w=800",
    predictedCaption: "A man flying with skateboard",
    bleuScore: 72,
    detectedObjects: ["person", "skateboard", "sky"],
    referenceCaptions: [
      "a skateboarder performing a high jump trick",
      "a young man airborne with his skateboard in blue sky",
      "skateboarder flying above the ramp performing trick",
      "a male athlete jumping with a skateboard outdoors",
      "person on skateboard suspended in air"
    ],
    vgg16FeatureDim: 4096,
    resNet50FeatureDim: 2048,
    yoloBoxes: [
      { label: "person", confidence: 0.96, color: "#6366f1", x: 30, y: 15, w: 40, h: 55 },
      { label: "skateboard", confidence: 0.91, color: "#f59e0b", x: 35, y: 65, w: 30, h: 15 }
    ],
    biGruCaption: "A man flying with skateboard",
    lstmCaption: "a young man jumping on skateboard",
    selectedDecoder: "BiGRU",
    meteorBiGru: 0.55,
    meteorLstm: 0.49
  },
  {
    id: "sample-3",
    title: "Girl Running on Beach",
    category: "People & Daily Life",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
    predictedCaption: "A girl is running on beach",
    bleuScore: 73,
    detectedObjects: ["girl", "beach", "ocean", "sand"],
    referenceCaptions: [
      "a young girl sprinting along the sandy ocean shoreline",
      "a girl running near ocean waves on sunny beach",
      "child enjoying running on beach sand",
      "girl jogging beside calm sea water",
      "young female running outdoors on beach"
    ],
    vgg16FeatureDim: 4096,
    resNet50FeatureDim: 2048,
    yoloBoxes: [
      { label: "girl", confidence: 0.95, color: "#ec4899", x: 40, y: 30, w: 25, h: 50 },
      { label: "beach", confidence: 0.99, color: "#14b8a6", x: 0, y: 50, w: 100, h: 50 }
    ],
    biGruCaption: "A girl is running on beach",
    lstmCaption: "a young girl running by the sea shore",
    selectedDecoder: "BiGRU",
    meteorBiGru: 0.56,
    meteorLstm: 0.50
  },
  {
    id: "sample-4",
    title: "Soccer Player with Ball",
    category: "Sports & Action",
    imageUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=800",
    predictedCaption: "a player in white uniform is running with ball",
    bleuScore: 73,
    detectedObjects: ["player", "uniform", "ball", "grass"],
    referenceCaptions: [
      "a soccer athlete in white uniform kicking soccer ball on field",
      "player running with ball across green stadium grass",
      "sports player in white kit chasing ball",
      "male player controlling soccer ball on turf",
      "athlete running behind ball on grass"
    ],
    vgg16FeatureDim: 4096,
    resNet50FeatureDim: 2048,
    yoloBoxes: [
      { label: "player", confidence: 0.93, color: "#8b5cf6", x: 20, y: 10, w: 50, h: 75 },
      { label: "ball", confidence: 0.97, color: "#ef4444", x: 60, y: 70, w: 15, h: 15 }
    ],
    biGruCaption: "a player in white uniform is running with ball",
    lstmCaption: "a man in white sports gear kicking ball on grass",
    selectedDecoder: "BiGRU",
    meteorBiGru: 0.57,
    meteorLstm: 0.51
  },
  {
    id: "sample-5",
    title: "White Dog in Grass",
    category: "Animals",
    imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800",
    predictedCaption: "a white dog runs around in grass",
    bleuScore: 75,
    detectedObjects: ["dog", "grass", "field"],
    referenceCaptions: [
      "a happy white dog running through lush green grass",
      "white canine sprinting across backyard lawn",
      "a cute dog enjoying running outdoors on grass",
      "white fur dog galloping through green lawn",
      "dog playing on grassy field"
    ],
    vgg16FeatureDim: 4096,
    resNet50FeatureDim: 2048,
    yoloBoxes: [
      { label: "dog", confidence: 0.96, color: "#3b82f6", x: 30, y: 25, w: 45, h: 55 },
      { label: "grass", confidence: 0.98, color: "#10b981", x: 0, y: 0, w: 100, h: 100 }
    ],
    biGruCaption: "a white dog runs around in grass",
    lstmCaption: "a white dog running on grassy field",
    selectedDecoder: "BiGRU",
    meteorBiGru: 0.58,
    meteorLstm: 0.53
  },
  {
    id: "sample-6",
    title: "Black Dog Jumping Log",
    category: "Animals",
    imageUrl: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800",
    predictedCaption: "a black dog jumping over a log",
    bleuScore: 76,
    detectedObjects: ["dog", "log", "forest"],
    referenceCaptions: [
      "a athletic black dog leaping gracefully over wooden log",
      "black dog jumping across fallen tree trunk in woods",
      "canine hopping over log on hiking path",
      "black dog mid-jump crossing wooden obstacle",
      "dog leaping over wood log in forest"
    ],
    vgg16FeatureDim: 4096,
    resNet50FeatureDim: 2048,
    yoloBoxes: [
      { label: "dog", confidence: 0.97, color: "#06b6d4", x: 35, y: 20, w: 40, h: 50 },
      { label: "log", confidence: 0.89, color: "#f59e0b", x: 20, y: 65, w: 60, h: 20 }
    ],
    biGruCaption: "a black dog jumping over a log",
    lstmCaption: "a dark dog leaps over a log in forest",
    selectedDecoder: "BiGRU",
    meteorBiGru: 0.60,
    meteorLstm: 0.54
  }
];

export const pipelineStages: PipelineStage[] = [
  {
    id: "stage-1",
    stepNumber: 1,
    title: "Multi-Stream Feature Extraction (Encoder)",
    subtitle: "VGG16 + ResNet50 + YOLO Real-time Detector",
    category: "Encoder",
    description: "Input image is processed in parallel through two pre-trained deep CNN models (VGG16 with 16 convolutional layers, ResNet50 with 50 residual layers) and YOLO object detector for localized bounding box features.",
    keyFunctions: [
      "VGG16 extracts high-level semantic visual features (4096-dim vector)",
      "ResNet50 extracts deep residual spatial feature maps (2048-dim vector)",
      "YOLO identifies discrete objects, bounding boxes, and confidence scores"
    ],
    outputType: "Tri-Stream Feature Tensors",
    bgColor: "bg-blue-50/70",
    borderColor: "border-blue-200",
    badgeText: "CNN & YOLO Encoder"
  },
  {
    id: "stage-2",
    stepNumber: 2,
    title: "Feature Concatenation & Deduplication",
    subtitle: "Feature Fusion Engine",
    category: "Fusion",
    description: "Fuses global CNN feature vectors from VGG16 and ResNet50 with spatial bounding box object descriptors from YOLO, eliminating duplicate visual tokens and unifying into a single optimized feature matrix.",
    keyFunctions: [
      "Concatenates 4096-d + 2048-d + YOLO bounding embeddings",
      "Redundant visual token filter and semantic alignment",
      "Produces dense compact visual context representation"
    ],
    outputType: "Unified Feature Vector (Dense Vector)",
    bgColor: "bg-indigo-50/70",
    borderColor: "border-indigo-200",
    badgeText: "Concatenation Layer"
  },
  {
    id: "stage-3",
    stepNumber: 3,
    title: "Dual Recurrent Language Generation (Decoder)",
    subtitle: "BiGRU vs. LSTM Dual Decoder",
    category: "Decoder",
    description: "The merged feature vector is fed simultaneously into Bidirectional Gated Recurrent Units (BiGRU) and Long Short-Term Memory (LSTM) networks to construct natural language English word sequences.",
    keyFunctions: [
      "BiGRU processes forward & backward contextual word semantics",
      "LSTM models long-term sequential word dependencies",
      "Generates candidate sentence pair A (BiGRU) and B (LSTM)"
    ],
    outputType: "Dual Candidate Captions",
    bgColor: "bg-emerald-50/70",
    borderColor: "border-emerald-200",
    badgeText: "BiGRU / LSTM Decoder"
  },
  {
    id: "stage-4",
    stepNumber: 4,
    title: "METEOR Metric Comparison & Output Selection",
    subtitle: "Performance Evaluation & Final Caption",
    category: "Evaluation",
    description: "Compares the generated candidate captions from BiGRU and LSTM using the METEOR metric against ground truth semantic patterns and outputs the caption with the highest METEOR score.",
    keyFunctions: [
      "Calculates exact unigram match, stem match, and synonym match",
      "Evaluates sentence structure order penalty (frag)",
      "Outputs optimal caption (Achieving 0.54 METEOR, 0.67 BLEU-1)"
    ],
    outputType: "Optimal Natural Language Description",
    bgColor: "bg-amber-50/70",
    borderColor: "border-amber-200",
    badgeText: "METEOR Optimization"
  }
];
