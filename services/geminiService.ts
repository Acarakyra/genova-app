


// FIX: Import 'Modality' for image editing API.
import { GoogleGenAI, Modality, Type } from "@google/genai";
import type { AspectRatio, ImageData, Resolution } from '../types';

const API_KEY_STORAGE_KEY = 'genova-api-key';

/**
 * Retrieves the API key from local storage and initializes the GoogleGenAI client.
 * Throws an error if the API key is not set.
 * @returns An object containing the initialized AI client and the API key.
 */
const getClient = (): { ai: GoogleGenAI; apiKey: string } => {
    const apiKey = localStorage.getItem(API_KEY_STORAGE_KEY);
    if (!apiKey) {
        throw new Error("API Key tidak diatur. Silakan atur di header.");
    }
    const ai = new GoogleGenAI({ apiKey });
    return { ai, apiKey };
};


type ImageInput = Pick<ImageData, 'data' | 'mimeType'>;

/**
 * Helper function to execute a Gemini API call with an automatic retry mechanism.
 * @param apiCall The async function that makes the API call.
 * @param maxRetries The maximum number of retries.
 * @returns The result of the API call.
 */
const executeWithRetry = async <T>(
  apiCall: () => Promise<T>,
  maxRetries: number = 3
): Promise<T> => {
  let attempt = 0;
  while (true) {
    try {
      return await apiCall();
    } catch (error) {
      attempt++;
      if (error instanceof Error) {
        const lowerCaseMessage = error.message.toLowerCase();
        // Check for retryable errors (rate limits, temporary server issues)
        const isRetryable = lowerCaseMessage.includes('429') || 
                            lowerCaseMessage.includes('rate limit') || 
                            lowerCaseMessage.includes('quota') ||
                            lowerCaseMessage.includes('503');
                            
        if (isRetryable && attempt < maxRetries) {
          const delay = Math.pow(2, attempt) * 1000 + Math.random() * 1000; // Exponential backoff with jitter
          console.warn(`API call failed (Attempt ${attempt}/${maxRetries}). Retrying in ${Math.round(delay / 1000)}s...`);
          await new Promise(res => setTimeout(res, delay));
          continue; // Retry the loop
        }
      }
      // If error is not retryable or max retries reached, throw it
      throw error;
    }
  }
};

export const generateEnhancedPrompt = async (
  idea: string,
  outputFormat: 'paragraph' | 'json' = 'paragraph'
): Promise<{ indonesia: string; inggris: string }> => {
  try {
    const { ai } = getClient();
    return await executeWithRetry(async () => {
      console.log(`Generating enhanced prompt for idea: "${idea}" with format: ${outputFormat} in Indonesian and English.`);

      // Indonesian Instructions
      const paragraphSystemInstructionID = `Anda adalah seorang ahli prompt engineer untuk generator gambar dan video AI seperti Imagen dan Veo. Tugas Anda adalah mengubah ide sederhana pengguna menjadi sebuah prompt yang kaya, sangat detail, dan menarik secara visual. Prompt yang dihasilkan harus berupa satu paragraf tunggal yang dipisahkan dengan koma. Fokus pada subjek, lingkungan, pencahayaan, gaya seni, komposisi, dan suasana hati. Jangan menambahkan teks percakapan atau penjelasan apa pun. Hanya hasilkan prompt final.

Contoh:
Ide Pengguna: naga di gunung
Prompt yang Dihasilkan: Seekor naga scaly merah agung bertengger di puncak gunung yang tertutup salju saat matahari terbit, gaya fantasi epik, pencahayaan sinematik, sudut lebar dramatis, sangat detail, 8K, fotorealistis.`;
      const jsonSystemInstructionID = `Anda adalah seorang ahli prompt engineer untuk generator gambar dan video AI. Tugas Anda adalah mengubah ide sederhana pengguna menjadi objek JSON yang terstruktur. JSON harus memiliki kunci-kunci berikut: \`subject\` (subjek utama), \`action\` (apa yang dilakukan subjek), \`setting\` (latar tempat), \`style\` (gaya visual, misal: fotorealistis, kartun, fantasi epik), \`lighting\` (pencahayaan, misal: pencahayaan sinematik, cahaya pagi yang lembut), dan \`cameraAngle\` (sudut kamera, misal: sudut lebar, close-up). Pastikan setiap nilai adalah string yang deskriptif. Jangan menambahkan teks percakapan atau penjelasan apa pun. Hanya hasilkan objek JSON.`;
      
      // English Instructions
      const paragraphSystemInstructionEN = `You are an expert prompt engineer for AI image and video generators like Imagen and Veo. Your task is to transform a user's simple idea into a rich, highly detailed, and visually compelling prompt. The resulting prompt should be a single, comma-separated paragraph. Focus on the subject, environment, lighting, art style, composition, and mood. Do not add any conversational text or explanations. Only output the final prompt.

Example:
User Idea: dragon on a mountain
Generated Prompt: A majestic, red scaly dragon perched atop a snow-capped mountain at sunrise, epic fantasy style, cinematic lighting, dramatic wide angle, highly detailed, 8K, photorealistic.`;
      const jsonSystemInstructionEN = `You are an expert prompt engineer for AI image and video generators. Your task is to transform a user's simple idea into a structured JSON object. The JSON should have the following keys: \`subject\` (the main subject), \`action\` (what the subject is doing), \`setting\` (the location), \`style\` (the visual style, e.g., photorealistic, cartoon, epic fantasy), \`lighting\` (e.g., cinematic lighting, soft morning light), and \`cameraAngle\` (e.g., wide angle, close-up). Ensure each value is a descriptive string. Do not add any conversational text or explanations. Only output the JSON object.`;
      
      const jsonSchema = {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING, description: "Subjek utama dari prompt." },
            action: { type: Type.STRING, description: "Tindakan yang dilakukan oleh subjek." },
            setting: { type: Type.STRING, description: "Latar tempat atau lingkungan." },
            style: { type: Type.STRING, description: "Gaya visual atau artistik." },
            lighting: { type: Type.STRING, description: "Jenis pencahayaan dalam adegan." },
            cameraAngle: { type: Type.STRING, description: "Sudut atau tipe pengambilan gambar." },
          },
          required: ['subject', 'action', 'setting', 'style', 'lighting', 'cameraAngle']
      };

      let indonesiaPromise;
      let inggrisPromise;

      if (outputFormat === 'json') {
        indonesiaPromise = ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: idea,
          config: {
            systemInstruction: jsonSystemInstructionID,
            temperature: 0.8,
            responseMimeType: "application/json",
            responseSchema: jsonSchema,
          },
        });
        inggrisPromise = ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: idea,
          config: {
            systemInstruction: jsonSystemInstructionEN,
            temperature: 0.8,
            responseMimeType: "application/json",
            responseSchema: jsonSchema,
          },
        });
      } else { // 'paragraph'
         indonesiaPromise = ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: idea,
          config: {
            systemInstruction: paragraphSystemInstructionID,
            temperature: 0.8,
          },
        });
        inggrisPromise = ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: idea,
          config: {
            systemInstruction: paragraphSystemInstructionEN,
            temperature: 0.8,
          },
        });
      }

      const [indonesiaResponse, inggrisResponse] = await Promise.all([indonesiaPromise, inggrisPromise]);

      let indonesiaResult = indonesiaResponse.text.trim();
      let inggrisResult = inggrisResponse.text.trim();

      if (outputFormat === 'json') {
          const jsonObject_id = JSON.parse(indonesiaResult);
          indonesiaResult = JSON.stringify(jsonObject_id, null, 2);
          const jsonObject_en = JSON.parse(inggrisResult);
          inggrisResult = JSON.stringify(jsonObject_en, null, 2);
      }

      console.log("Enhanced prompts generated successfully in both languages.");
      return { indonesia: indonesiaResult, inggris: inggrisResult };
    });
  } catch (error) {
    console.error("An error occurred during prompt enhancement:", error);
    if (error instanceof Error) {
        const lowerCaseMessage = error.message.toLowerCase();
        if (lowerCaseMessage.includes('429') || lowerCaseMessage.includes('rate limit')) {
            throw new Error("Terlalu banyak permintaan. Silakan coba lagi nanti.");
        }
        if (lowerCaseMessage.includes('quota')) {
            throw new Error("Kuota API telah habis. Silakan periksa langganan Anda.");
        }
        if (lowerCaseMessage.includes('safety') || lowerCaseMessage.includes('policy') || lowerCaseMessage.includes('blocked')) {
            throw new Error("Ide Anda mungkin melanggar kebijakan keamanan. Coba gunakan ide yang berbeda.");
        }
        throw new Error(`An error occurred: ${error.message}`);
    }
    throw new Error("An unknown error occurred during prompt enhancement.");
  }
};

// FIX: Add missing generateImage function.
export const generateImage = async (
  prompt: string,
  model: 'imagen-4.0-generate-001' | 'gemini-2.5-flash-image-preview',
  images: ImageInput[],
  aspectRatio: AspectRatio,
  numberOfImages: number
): Promise<string[]> => {
  try {
    const { ai } = getClient();
    return await executeWithRetry(async () => {
      console.log(`Generating images with model: ${model}, prompt: "${prompt}"`);

      if (model === 'imagen-4.0-generate-001') {
        console.log(`Using Imagen 4. Config: aspectRatio=${aspectRatio}, numberOfImages=${numberOfImages}`);
        const response = await ai.models.generateImages({
          model: 'imagen-4.0-generate-001',
          prompt,
          config: {
            numberOfImages,
            aspectRatio,
            outputMimeType: 'image/png',
          },
        });
        
        const imageUrls = response.generatedImages.map(img => {
          const base64ImageBytes = img.image.imageBytes;
          return `data:image/png;base64,${base64ImageBytes}`;
        });
        console.log(`Successfully generated ${imageUrls.length} images.`);
        return imageUrls;
      } 
      
      else if (model === 'gemini-2.5-flash-image-preview') {
        if (!images || images.length === 0) {
          throw new Error("At least one reference image is required for the image editing model.");
        }
        console.log(`Using Nano Banana (edit model) with ${images.length} reference images.`);
        
        const generationPromises = images.map(async (image) => {
          const imagePart = {
            inlineData: {
              data: image.data,
              mimeType: image.mimeType,
            },
          };
          const textPart = { text: prompt };

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts: [imagePart, textPart] },
            config: {
              responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
          });
          
          const imageUrls: string[] = [];
           if (response.candidates && response.candidates.length > 0) {
              for (const part of response.candidates[0].content.parts) {
                  if (part.inlineData) {
                      const base64ImageBytes = part.inlineData.data;
                      const mimeType = part.inlineData.mimeType;
                      imageUrls.push(`data:${mimeType};base64,${base64ImageBytes}`);
                  }
              }
          }
          return imageUrls;
        });
        
        const results = await Promise.all(generationPromises);
        const allImageUrls = results.flat(); 
        
        console.log(`Successfully generated ${allImageUrls.length} edited images.`);
        return allImageUrls;
      }

      else {
        throw new Error(`Unsupported image generation model: ${model}`);
      }
    });
  } catch (error) {
    console.error("An error occurred during image generation:", error);
    if (error instanceof Error) {
        const lowerCaseMessage = error.message.toLowerCase();
        if (lowerCaseMessage.includes('429') || lowerCaseMessage.includes('rate limit')) {
            throw new Error("Terlalu banyak permintaan. Silakan coba lagi nanti.");
        }
        if (lowerCaseMessage.includes('quota')) {
            throw new Error("Kuota API telah habis. Silakan periksa langganan Anda.");
        }
        if (lowerCaseMessage.includes('safety') || lowerCaseMessage.includes('policy') || lowerCaseMessage.includes('blocked')) {
            throw new Error("Konten Anda mungkin melanggar kebijakan keamanan. Coba gunakan gambar atau prompt yang berbeda.");
        }
        throw new Error(`An error occurred: ${error.message}`);
    }
    throw new Error("An unknown error occurred during image generation.");
  }
};


export const generateVideo = async (
  prompt: string,
  aspectRatio: AspectRatio,
  image: ImageInput | null,
  model: string,
  soundEnabled: boolean,
  resolution: Resolution
): Promise<string> => {
  try {
    const { ai, apiKey } = getClient();
    return await executeWithRetry(async () => {
      console.log("Starting video generation with model:", model, "prompt:", prompt, "and aspect ratio:", aspectRatio);

      const generateVideosParams: {
          model: string;
          prompt: string;
          image?: { imageBytes: string; mimeType: string };
          config: {
              numberOfVideos: number;
              // @ts-ignore
              aspectRatio: AspectRatio;
              // @ts-ignore
              enableSound?: boolean;
              // @ts-ignore
              resolution?: Resolution;
          }
      } = {
        model: model,
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          // The VEO API documentation is sparse, but aspect ratio is a standard param.
          // We will include it based on common media generation API patterns.
          // @ts-ignore - Assuming aspectRatio is a valid but possibly undocumented parameter for video.
          aspectRatio: aspectRatio,
        }
      };

      if (model === 'veo-3.0-fast-generate-001') {
          generateVideosParams.config.enableSound = soundEnabled;
          generateVideosParams.config.resolution = resolution;
          console.log(`Using VEO 3 specific params: sound=${soundEnabled}, resolution=${resolution}`);
      }


      if (image) {
          console.log("Including reference image with mime type:", image.mimeType);
          generateVideosParams.image = {
              imageBytes: image.data,
              mimeType: image.mimeType,
          };
      }

      let operation = await ai.models.generateVideos(generateVideosParams);

      console.log("Video generation operation started:", operation.name);

      while (!operation.done) {
        console.log("Polling for video status... Current state:", operation.metadata?.state);
        // Wait for 10 seconds before polling again
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      console.log("Video generation operation finished.");

      if (operation.error) {
          console.error("Operation failed:", operation.error);
          throw new Error(`Video generation failed: ${operation.error.message}`);
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

      if (!downloadLink) {
        throw new Error("Could not retrieve video download link from the API response.");
      }
      
      console.log("Fetching video from download link:", downloadLink);

      // The response.body contains the MP4 bytes. You must append an API key when fetching from the download link.
      const response = await fetch(`${downloadLink}&key=${apiKey}`);
      
      if (!response.ok) {
          throw new Error(`Failed to download video file. Status: ${response.statusText}`);
      }

      const videoBlob = await response.blob();
      const videoUrl = URL.createObjectURL(videoBlob);
      
      console.log("Video successfully downloaded and available at:", videoUrl);
      return videoUrl;
    });
  } catch (error) {
    console.error("An error occurred during video generation:", error);
    if (error instanceof Error) {
        const lowerCaseMessage = error.message.toLowerCase();
        if (lowerCaseMessage.includes('429') || lowerCaseMessage.includes('rate limit')) {
            throw new Error("Terlalu banyak permintaan. Silakan coba lagi nanti.");
        }
        if (lowerCaseMessage.includes('quota')) {
            throw new Error("Kuota API telah habis. Silakan periksa langganan Anda.");
        }
        if (lowerCaseMessage.includes('safety') || lowerCaseMessage.includes('policy') || lowerCaseMessage.includes('blocked')) {
            throw new Error("Konten Anda mungkin melanggar kebijakan keamanan. Coba gunakan gambar atau prompt yang berbeda.");
        }
        throw new Error(`An error occurred: ${error.message}`);
    }
    throw new Error("An unknown error occurred during video generation.");
  }
};