
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { decode, encode, decodeAudioData, createPcmBlob } from "../utils/audioUtils";

const apiKey = process.env.API_KEY || "";

export const generateSkiGearExample = async (style: string): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `A single mannequin or model wearing professional ultra-90s retro neon ski gear, ${style} style, bright pink and electric blue colors, vibrant background, high resolution.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating gear example:", error);
  }
  return null;
};

export const transformUserImage = async (userPhotoBase64: string, gearDescription: string): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey });
  const base64Data = userPhotoBase64.split(',')[1];
  const prompt = `Dress the person in this photo in professional, radical 90s retro neon ski gear. The gear should be: ${gearDescription}. Keep the person's face and original pose. Replace their current clothes with high-quality ski jacket, goggles, and winter accessories. Vibrant 90s aesthetic.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: 'image/png' } },
          { text: prompt }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error transforming image:", error);
  }
  return null;
};

export const setupLiveSession = async (
  onAudio: (buffer: AudioBuffer) => void,
  onTranscription: (text: string, isUser: boolean) => void,
  onInterrupt: () => void,
  onOpen?: () => void
) => {
  const ai = new GoogleGenAI({ apiKey });
  const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
  const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  const sessionPromise = ai.live.connect({
    model: 'gemini-2.5-flash-native-audio-preview-12-2025',
    callbacks: {
      onopen: () => {
        onOpen?.();
        const source = inputAudioContext.createMediaStreamSource(stream);
        const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
        scriptProcessor.onaudioprocess = (e) => {
          const inputData = e.inputBuffer.getChannelData(0);
          const pcmData = createPcmBlob(inputData);
          sessionPromise.then(session => {
            session.sendRealtimeInput({ media: { data: pcmData, mimeType: 'audio/pcm;rate=16000' } });
          });
        };
        source.connect(scriptProcessor);
        scriptProcessor.connect(inputAudioContext.destination);
      },
      onmessage: async (message: LiveServerMessage) => {
        if (message.serverContent?.outputTranscription) {
          onTranscription(message.serverContent.outputTranscription.text, false);
        } else if (message.serverContent?.inputTranscription) {
          onTranscription(message.serverContent.inputTranscription.text, true);
        }

        const audioBase64 = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
        if (audioBase64) {
          const buffer = await decodeAudioData(decode(audioBase64), outputAudioContext, 24000, 1);
          onAudio(buffer);
        }

        if (message.serverContent?.interrupted) {
          onInterrupt();
        }
      },
      onerror: (e) => console.error("Live API Error:", e),
      onclose: () => console.log("Live API Connection Closed"),
    },
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } },
      outputAudioTranscription: {},
      inputAudioTranscription: {},
      systemInstruction: "You are 'Bayside Bobby', a radical 90s assistant from a show like Saved by the Bell. Use 90s slang like 'rad', 'tubular', 'as if', and 'totally'. Your job is to help the user pick a retro ski outfit. Be energetic, fun, and very helpful. Ask them what color or style of neon ski gear they want. Mention options like 'Neon Lightning', 'Electric Sunset', or 'Arctic Blast'. Once they choose, acknowledge it with enthusiasm."
    }
  });

  return {
    close: async () => {
      const session = await sessionPromise;
      session.close();
      stream.getTracks().forEach(t => t.stop());
      await inputAudioContext.close();
      await outputAudioContext.close();
    }
  };
};
