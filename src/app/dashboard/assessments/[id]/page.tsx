"use client";

import React, { useEffect, useRef, use } from "react";
import {
  AssessmentIntro,
  AssessmentEvaluation,
  AssessmentResults,
  AssessmentHeader,
  AssessmentNotFound,
  AssessmentAnalysis,
} from "@/components/dashboard/assessment";
import { useMediaStream } from "@/hooks/useMediaStream";
import { useGeminiLive } from "@/hooks/useGeminiLive";
import { useAssessment } from "@/hooks";
import { PageLoader } from "@/components/ui";
import { createSystemInstruction } from "@/utils/prompt";
import { Assessment } from "@/types/assessment";
/*
 * Internal component that handles the active assessment session.
 * It is only rendered when 'assessment' data is available.
 */
function AssessmentSession({
  assessment,
  evaluating,
  evaluateAssessment,
  uploadVideoChunk,
}: {
  assessment: Assessment;
  evaluating: boolean;
  evaluateAssessment: (id: string) => Promise<void>;
  uploadVideoChunk: (id: string, chunk: Blob) => Promise<void>;
}) {
  console.log(assessment);
  const { stream, connectionType, startCamera, startScreenShare, stopStream } =
    useMediaStream();

  const videoRef = useRef<HTMLVideoElement>(null);
  const videoCanvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const systemInstruction = createSystemInstruction(assessment);

  const isGeminiActive = assessment.status === "pending" && !!stream;

  const { connectionStatus, isModelSpeaking, transcript, audioLevel } =
    useGeminiLive({
      stream,
      connectionType,
      isActive: isGeminiActive,
      videoRef,
      videoCanvasRef,
      systemInstruction,
    });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [transcript]);

  const handleStartCamera = async () => {
    await startCamera();
  };

  const handleStartScreenShare = async () => {
    await startScreenShare();
  };

  const handleEvaluate = async () => {
    stopStream();
    if (assessment) {
      await evaluateAssessment(assessment.id);
    }
  };

  useEffect(() => {
    if (assessment.status === "processing" && !stream) {
      stopStream();
    }
  }, [assessment.status, stream]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <AssessmentHeader assessment={assessment} />

      {/* --- Main Stage --- */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        {/* PHASE 1: CONNECT SCREEN */}
        {assessment.status === "pending" && !stream && !evaluating && (
          <AssessmentIntro
            assessment={assessment}
            onStartCamera={handleStartCamera}
            onStartScreenShare={handleStartScreenShare}
          />
        )}

        {/* PHASE 2: EVALUATION (ACTIVE TESTING) */}
        {assessment.status === "pending" && stream && (
          <AssessmentEvaluation
            stream={stream}
            connectionStatus={connectionStatus}
            connectionType={connectionType}
            isGeminiActive={isGeminiActive}
            isModelSpeaking={isModelSpeaking}
            transcript={transcript}
            onEvaluate={handleEvaluate}
            isEvaluating={evaluating}
            videoRef={videoRef}
            videoCanvasRef={videoCanvasRef}
            scrollRef={scrollRef}
            assessmentId={assessment.id}
            onUploadChunk={uploadVideoChunk}
          />
        )}

        {(assessment.status === "processing" || evaluating) && <AssessmentAnalysis />}

        {/* PHASE 4: COMPLETE (RESULT) */}
        {assessment.status === "completed" && (
          <AssessmentResults
            assessment={assessment}
            type={assessment.assessable_type as "platform" | "lesson" | "task"}
          />
        )}
      </main>
    </div>
  );
}

export default function AssessmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const {
    getAssessment,
    assessment,
    loading,
    evaluating,
    evaluateAssessment,
    uploadVideoChunk,
  } = useAssessment();

  useEffect(() => {
    getAssessment(id);
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  if (!assessment) {
    return <AssessmentNotFound />;
  }

  return (
    <AssessmentSession
      assessment={assessment}
      evaluating={evaluating}
      evaluateAssessment={evaluateAssessment}
      uploadVideoChunk={uploadVideoChunk}
    />
  );
}
