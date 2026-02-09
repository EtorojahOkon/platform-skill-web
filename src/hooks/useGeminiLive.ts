import { useState, useEffect, useRef, useCallback } from "react";
import { GeminiWebSocket } from "@/services/geminiWebSocket";
import { useUserStore } from "@/store";
import { Base64 } from "js-base64";
import { ConnectionType } from "./useMediaStream";

interface UseGeminiLiveProps {
  stream: MediaStream | null;
  connectionType: ConnectionType;
  isActive: boolean; // Controls whether to connect or disconnect
  videoRef: React.RefObject<HTMLVideoElement | null>;
  videoCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  systemInstruction?: string;
}

export function useGeminiLive({
  stream,
  connectionType,
  isActive,
  videoRef,
  videoCanvasRef,
  systemInstruction,
}: UseGeminiLiveProps) {
  const [connectionStatus, setConnectionStatus] = useState<
    "disconnected" | "connecting" | "connected"
  >("disconnected");
  const [isModelSpeaking, setIsModelSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const [audioLevel, setAudioLevel] = useState(0);

  const { voiceConfig } = useUserStore();

  const geminiWsRef = useRef<GeminiWebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioWorkletNodeRef = useRef<AudioWorkletNode | null>(null);
  const imageIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const setupInProgressRef = useRef(false);
  const isModelSpeakingRef = useRef(false);

  // ... (keep handleTranscription, cleanupAudio, cleanupWebSocket, cleanupAll, captureAndSendImage as is)

  const handleTranscription = useCallback((text: string) => {
    setTranscript((prev) => [...prev, text]);
  }, []);

  const cleanupAudio = useCallback(() => {
    if (audioWorkletNodeRef.current) {
      audioWorkletNodeRef.current.disconnect();
      audioWorkletNodeRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  }, []);

  const cleanupWebSocket = useCallback(() => {
    if (geminiWsRef.current) {
      geminiWsRef.current.disconnect();
      geminiWsRef.current = null;
    }
    setConnectionStatus("disconnected");
  }, []);

  const cleanupAll = useCallback(() => {
    if (imageIntervalRef.current) {
      clearInterval(imageIntervalRef.current);
      imageIntervalRef.current = null;
    }
    cleanupWebSocket();
    cleanupAudio();
  }, [cleanupWebSocket, cleanupAudio]);

  const captureAndSendImage = useCallback(() => {
    if (!videoRef.current || !videoCanvasRef.current || !geminiWsRef.current)
      return;

    if (
      videoRef.current.videoWidth === 0 ||
      videoRef.current.videoHeight === 0
    ) {
      return;
    }

    const canvas = videoCanvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const TARGET_SIZE = 768;
    canvas.width = TARGET_SIZE;
    canvas.height = TARGET_SIZE;

    const videoWidth = videoRef.current.videoWidth;
    const videoHeight = videoRef.current.videoHeight;
    const scale = Math.min(TARGET_SIZE / videoWidth, TARGET_SIZE / videoHeight);
    const scaledWidth = videoWidth * scale;
    const scaledHeight = videoHeight * scale;
    const offsetX = (TARGET_SIZE - scaledWidth) / 2;
    const offsetY = (TARGET_SIZE - scaledHeight) / 2;

    try {
      context.fillStyle = "black";
      context.fillRect(0, 0, TARGET_SIZE, TARGET_SIZE);
      context.drawImage(
        videoRef.current,
        offsetX,
        offsetY,
        scaledWidth,
        scaledHeight
      );

      const imageData = canvas.toDataURL("image/jpeg", 0.8);
      const b64Data = imageData.split(",")[1];
      geminiWsRef.current.sendMediaChunk(b64Data, "image/jpeg");
    } catch (e) {
      console.error("[Image] Error capturing frame:", e);
    }
  }, [videoRef, videoCanvasRef]);

  useEffect(() => {
    let mounted = true;

    if (!isActive || !stream) {
      cleanupAll();
      return;
    }

    const initializeGemini = async () => {
      if (geminiWsRef.current || setupInProgressRef.current) return;

      setupInProgressRef.current = true;
      console.log("Initializing Gemini connection...");
      setConnectionStatus("connecting");

      // 1. WebSocket Setup
      const ws = new GeminiWebSocket(
        (text) => console.log("Received from Gemini:", text),
        () => {
          console.log("[Gemini] WebSocket connected");
          if (mounted) {
            setConnectionStatus("connected");
            // Start image capture
            const startImageCapture = () => {
              if (imageIntervalRef.current) clearInterval(imageIntervalRef.current);
              if (videoRef.current && videoRef.current.videoWidth > 0) {
                console.log("[Image] Starting capture...");
                imageIntervalRef.current = setInterval(captureAndSendImage, 5000);
              } else {
                setTimeout(startImageCapture, 500);
              }
            };
            startImageCapture();
          }
        },
        (isPlaying) => {
          if (mounted) {
            setIsModelSpeaking(isPlaying);
            isModelSpeakingRef.current = isPlaying;
          }
        },
        (level) => { /* Handle Output Level */ },
        handleTranscription,
        (error) => {
          console.error("Gemini WebSocket Error:", error);
          if (mounted) setConnectionStatus("disconnected");
        },
        () => {
           if (mounted) setConnectionStatus("disconnected");
        },
        systemInstruction,
        voiceConfig
      );

      geminiWsRef.current = ws;
      ws.connect();

      // 2. Audio Setup
      try {
        let audioStream = stream;
        const audioTracks = stream.getAudioTracks();
        const needsMicrophone = connectionType === "screen" || audioTracks.length === 0;

        if (needsMicrophone) {
          console.log("[Audio] Requesting microphone...");
          try {
             const micStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    sampleRate: 16000,
                    channelCount: 1,
                    echoCancellation: true,
                    autoGainControl: true,
                    noiseSuppression: true,
                }
             });
             audioStream = micStream;
          } catch (e) {
             console.error("[Audio] Mic permission denied", e);
             return; // Cannot proceed without audio
          }
        }

        const audioCtx = new AudioContext({ sampleRate: 16000 });
        audioContextRef.current = audioCtx;
        if (audioCtx.state === 'suspended') await audioCtx.resume();

        await audioCtx.audioWorklet.addModule("/worklets/audio-processor.js");

        if (!mounted) {
            audioCtx.close();
            return;
        }

        const workletNode = new AudioWorkletNode(audioCtx, "audio-processor", {
             numberOfInputs: 1,
             numberOfOutputs: 1,
             processorOptions: { sampleRate: 16000, bufferSize: 4096 },
             channelCount: 1,
             channelCountMode: "explicit",
             channelInterpretation: "speakers",
        });
        audioWorkletNodeRef.current = workletNode;
        
        const source = audioCtx.createMediaStreamSource(audioStream);
        source.connect(workletNode);

        const VAD_THRESHOLD = 0.1;
        workletNode.port.onmessage = (event) => {
            if (isModelSpeakingRef.current) return;
            const { pcmData, level } = event.data;
            if (mounted) setAudioLevel(level);

            if (level >= VAD_THRESHOLD) {
                const b64Data = Base64.fromUint8Array(new Uint8Array(pcmData));
                ws.sendMediaChunk(b64Data, "audio/pcm");
            }
        };

        console.log("[Audio] Setup complete");

      } catch (e) {
        console.error("[Audio] Setup error:", e);
      } finally {
        setupInProgressRef.current = false;
      }
    };

    initializeGemini();

    return () => {
      mounted = false;
      cleanupAll();
    };

  }, [isActive, stream, connectionType, cleanupAll, captureAndSendImage, handleTranscription, videoRef]);

  return {
    connectionStatus,
    isModelSpeaking,
    transcript,
    audioLevel,
  };
}
