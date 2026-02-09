import { useState, useCallback, useEffect } from "react";

export type ConnectionType = "camera" | "screen" | null;

export function useMediaStream() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [connectionType, setConnectionType] = useState<ConnectionType>(null);

  const stopStream = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      setConnectionType(null);
    }
  }, [stream]);

  const startCamera = useCallback(async () => {
    console.log("[StartCamera] Requesting camera + mic...");
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      console.log("[StartCamera] Got stream!");
      
      setStream(mediaStream);
      setConnectionType("camera");
      return true;
    } catch (err) {
      console.error("[StartCamera] Error:", err);
      return false;
    }
  }, []);

  const startScreenShare = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      setStream(mediaStream);
      setConnectionType("screen");

      // Handle stream stop from browser UI
      mediaStream.getVideoTracks()[0].onended = () => {
        stopStream();
      };
      return true;
    } catch (err) {
      console.error("Error accessing screen share:", err);
      return false;
    }
  }, [stopStream]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return {
    stream,
    connectionType,
    startCamera,
    startScreenShare,
    stopStream,
  };
}
