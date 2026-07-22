import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import {
  paperDetails,
  singleModelBenchmarks,
  hybridModelBenchmarks,
  epochTrainingData,
  thresholdMetricsData,
  sampleCaptions,
  pipelineStages,
  datasetSummary
} from "./src/data/captionData";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "25mb" }));

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.get("/api/caption/data", (_req, res) => {
    res.json({
      paperDetails,
      singleModelBenchmarks,
      hybridModelBenchmarks,
      epochTrainingData,
      thresholdMetricsData,
      sampleCaptions,
      pipelineStages,
      datasetSummary
    });
  });

  app.post("/api/caption/generate", async (req, res) => {
    try {
      const { imageId, base64Image, imageUrl } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      // Real Gemini API vision captioning if key is available and base64/URL provided
      let geminiCaption = "";
      if (apiKey && (base64Image || imageUrl)) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          if (base64Image) {
            const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");
            const response = await ai.models.generateContent({
              model: "gemini-2.5-flash",
              contents: [
                {
                  inlineData: {
                    mimeType: "image/jpeg",
                    data: cleanBase64
                  }
                },
                "Describe this image in a single natural, concise, human-like caption sentence in English (max 15 words). Focus on key objects, actions, and scene context, like a standard image caption dataset."
              ]
            });
            geminiCaption = response.text?.trim() || "";
          }
        } catch (err) {
          console.warn("Gemini vision fallback to hybrid model simulation:", err);
        }
      }

      // Simulated Hybrid Model pipeline results (VGG16 + ResNet50 + YOLO -> BiGRU/LSTM -> METEOR)
      const matchingSample = sampleCaptions.find(s => s.id === imageId);
      const predictedCaption = geminiCaption || matchingSample?.predictedCaption || "a person interacting with objects in an outdoor environment";
      const bleuScore = matchingSample?.bleuScore || Math.floor(70 + Math.random() * 8);
      
      res.json({
        success: true,
        imageId: imageId || "custom-upload",
        predictedCaption,
        bleuScore,
        meteorScore: 0.54,
        rougeScore: 0.31,
        selectedDecoder: "BiGRU",
        pipelineMetrics: {
          vgg16FeatureDim: 4096,
          resNet50FeatureDim: 2048,
          yoloDetectedObjects: matchingSample?.detectedObjects || ["object", "background"],
          meteorBiGru: 0.58,
          meteorLstm: 0.52,
          processingTimeMs: Math.floor(140 + Math.random() * 50)
        }
      });
    } catch (err: any) {
      console.error("Server caption generation error:", err);
      res.status(500).json({ error: "Failed to generate image caption." });
    }
  });

  // Vite middleware or production static build
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Image Captioning Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

