import React, { useRef, useEffect } from "react";
import {
  StopCircle,
  Loader2,
  Zap,
  Target,
} from "lucide-react";

interface AssessmentEvaluationProps {
  stream: MediaStream | null;
  connectionStatus: "disconnected" | "connecting" | "connected";
  connectionType: "camera" | "screen" | null;
  isGeminiActive: boolean;
  isModelSpeaking: boolean;
  transcript: string[];
  onEvaluate: () => void;
  isEvaluating: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  videoCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

export function AssessmentEvaluation({
  stream,
  connectionStatus,
  connectionType,
  isGeminiActive,
  isModelSpeaking,
  transcript,
  onEvaluate,
  isEvaluating,
  videoRef,
  videoCanvasRef,
  scrollRef,
  assessmentId,
  onUploadChunk,
}: AssessmentEvaluationProps & {
  assessmentId: string;
  onUploadChunk: (id: string, chunk: Blob) => Promise<void>;
}) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  useEffect(() => {
    if (connectionType === "screen" && stream) {
      const options = { mimeType: "video/webm" };
      try {
        const recorder = new MediaRecorder(stream, options);
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = async (event) => {
          if (event.data.size > 0) {
           await onUploadChunk(assessmentId, event.data);
          }
        };

        recorder.start(10000); // Capture chunks every 10 seconds
      } catch (error) {
        console.error("Error creating MediaRecorder:", error);
      }
    }

    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
    };
  }, [connectionType, stream, assessmentId, onUploadChunk]);
    
  return (
    <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
      {/* Left: AI Monitor / Video Preview */}
      <div className="bg-slate-900 rounded-3xl overflow-hidden flex flex-col relative min-h-[400px] border border-slate-800 shadow-2xl">
        {/* Live Stream Feed */}
        {stream ? (
          <video
            autoPlay
            muted={true} // Always mute local video to prevent echo
            playsInline
            ref={(video) => {
                if (video && videoRef) {
                    // @ts-ignore
                    videoRef.current = video;
                    video.srcObject = stream;
                    video.onloadedmetadata = () => {
                        video.play().catch(e => console.error("[Video] Play error:", e));
                    };
                }
            }}
            className="w-full h-full object-cover absolute inset-0 opacity-80"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-800/50">
            <Loader2 className="w-10 h-10 text-white animate-spin" />
          </div>
        )}

        {/* Connection Status Overlay */}
        {connectionStatus !== "connected" && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20 backdrop-blur-sm">
            <div className="text-center space-y-3">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
              <p className="text-white font-medium">Connecting to Gemini...</p>
            </div>
          </div>
        )}

        {/* Overlay Content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-6 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900/90">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-red-500/20 px-3 py-1 rounded-full border border-red-500/30 backdrop-blur-sm">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold tracking-wider uppercase text-red-400">
                  Live
                </span>
              </div>
              {connectionType === "screen" && (
                <div className="bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30 backdrop-blur-sm text-xs font-bold text-blue-400">
                  Screen Share
                </div>
              )}
            </div>
          </div>

          {/* Gemini Live Popup Overlay */}
          {isGeminiActive && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[280px]">
              <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl animate-in zoom-in-95 fade-in duration-300">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 p-[2px]">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" fill="currentColor" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">
                      Gemini Live
                    </h4>
                    <p className="text-xs text-slate-400">
                      {isModelSpeaking ? "Speaking..." : "Listening..."}
                    </p>
                  </div>
                </div>
                {/* Audio waveform visualization */}
                <div className="flex items-center justify-center gap-1 h-6">
                  {[1, 2, 3, 4, 5, 4, 3, 2].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-full ${
                        isModelSpeaking
                          ? "bg-blue-400 animate-pulse"
                          : "bg-white/20"
                      }`}
                      style={{
                        height: isModelSpeaking ? `${h * 4}px` : "4px",
                        animationDelay: `${i * 0.1}s`,
                        transition: "all 0.2s ease",
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mt-auto">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-white">
                  Assessment in Progress
                </h2>
                <p className="text-slate-400 text-sm">
                  Gemini is evaluating your actions.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                    onClick={onEvaluate}
                    disabled={isEvaluating}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full transition-all font-bold flex items-center gap-2 shadow-lg hover:shadow-red-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="End Session"
                >
                    {isEvaluating ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Evaluating...</span>
                        </>
                    ) : (
                        <>
                            <StopCircle className="w-5 h-5" />
                            <span>End Session</span>
                        </>
                    )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Live Transcript / Context */}
      <div className="flex flex-col h-[400px] bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
          <span className="text-sm font-bold text-slate-500 uppercase flex items-center gap-2">
            <Target className="w-4 h-4" /> Live Analysis
          </span>
          <span className="text-xs font-mono text-slate-400">
            SESSION ID: #8X92-A
          </span>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>

          <div
            ref={scrollRef}
            className="space-y-6 h-full overflow-y-auto pt-10 pb-20 px-6 scrollbar-hide"
          >
            {transcript.map((line, index) => (
              <div
                key={index}
                className="flex gap-4 animate-in slide-in-from-bottom-2 fade-in duration-500"
              >
                <div className="mt-1 flex-shrink-0">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      index === transcript.length - 1
                        ? "bg-blue-600 animate-pulse"
                        : "bg-slate-300"
                    }`}
                  ></div>
                </div>
                <div className="space-y-1">
                  <p
                    className={`text-sm ${
                      index === transcript.length - 1
                        ? "text-slate-900 font-medium"
                        : "text-slate-500"
                    }`}
                  >
                    {line}
                  </p>
                  <span className="text-[10px] text-slate-300 font-mono">
                    {new Date().toLocaleTimeString([], {
                      hour12: false,
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
            {/* Typing indicator */}
            {isModelSpeaking && (
              <div className="flex gap-4">
                <div className="mt-2 w-2 h-2 rounded-full bg-slate-200"></div>
                <div className="flex gap-1 bg-slate-50 p-2 rounded-xl rounded-tl-none">
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce delay-150"></span>
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce delay-300"></span>
                </div>
              </div>
            )}
          </div>

          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
        </div>
      </div>

      {/* Hidden canvas for video processing */}
      <canvas ref={videoCanvasRef} className="hidden" />
    </div>
  );
}
