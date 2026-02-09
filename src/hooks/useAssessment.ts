import { clientApi } from "@/lib/axios/client";
import { Assessment } from "@/types/assessment";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function useAssessment() {
  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [assessment, setAssessment] = useState<Assessment | null>(null);

  const router = useRouter();

  const getAssessment = async (id: string, isBackground = false) => {
    if (!isBackground) {
      setLoading(true);
    }

    try {
      const response = await clientApi.get(`/api/assessments/${id}`);
      const { assessment } = response.data.data;
      setAssessment(assessment);
    } catch {
      if (!isBackground) {
        toast.error("Failed to get assessment");
      }
    } finally {
      if (!isBackground) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    let pollingTimer: NodeJS.Timeout;

    if (assessment?.status === "processing") {
      pollingTimer = setTimeout(() => {
        getAssessment(assessment.id, true);
      }, 3000);
    }

    return () => clearTimeout(pollingTimer);
  }, [assessment]);

  const startAssessment = async (lessonId?: string, taskId?: string) => {
    setLoading(true);

    try {
      const response = await clientApi.post("/api/assessments", {
        lesson_id: lessonId,
        task_id: taskId,
      });
      const { assessment_id } = response.data.data;

      router.push(`/dashboard/assessments/${assessment_id}`);
    } catch {
      toast.error("Failed to start assessment");
    } finally {
      setLoading(false);
    }
  };

  const uploadVideoChunk = async (id: string, chunk: Blob) => {
    const formData = new FormData();
    formData.append("video_chunk", chunk, "video.webm");

    try {
      await clientApi.post(`/api/assessments/${id}/video-chunk`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } catch (error) {
      console.error("Failed to upload video chunk:", error);
    }
  };

  const evaluateAssessment = async (id: string) => {
     setEvaluating(true);
    try {
      const response = await clientApi.post(`/api/assessments/${id}/evaluate`);
       const { assessment } = response.data.data;
      setAssessment(assessment);
    } catch {
      toast.error("Failed to evaluate assessment");
    } finally {
      setEvaluating(false);
    }
  };

  return {
    loading,
    evaluating,
    assessment,
    getAssessment,
    startAssessment,
    uploadVideoChunk,
    evaluateAssessment,
  };
}
