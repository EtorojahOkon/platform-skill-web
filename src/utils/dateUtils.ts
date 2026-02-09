import { Assessment } from "@/types/assessment";

export function calculateTimeTaken(assessment: Assessment): string {
  if (assessment.assessable && "updated_at" in assessment.assessable) {
    const updatedAt = (assessment.assessable as { updated_at?: string })
      .updated_at;
    if (updatedAt) {
      // Parse created_at: "2026-02-09 17:06:42" -> treat as UTC
      const createdDateStr = assessment.created_at.includes("T")
        ? assessment.created_at
        : assessment.created_at.replace(" ", "T");
      // Ensure UTC by appending Z if not present
      const startStr = createdDateStr.endsWith("Z")
        ? createdDateStr
        : createdDateStr + "Z";
      const start = new Date(startStr);
      const end = new Date(updatedAt);
      const diffMs = end.getTime() - start.getTime();
      if (diffMs < 0) return "N/A";
      const totalMinutes = Math.floor(diffMs / 60000);
      const seconds = Math.floor((diffMs % 60000) / 1000);
      if (totalMinutes > 0) {
        return `${totalMinutes}m ${seconds}s`;
      }
      return `${seconds}s`;
    }
  }
  return "N/A";
}
