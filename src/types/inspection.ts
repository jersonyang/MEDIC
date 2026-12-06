export type DefectType = "Pothole" | "Pavement crack";
export type Severity = "Low" | "Moderate" | "High";
export type ReviewStatus = "Unreviewed" | "In review" | "Reviewed";
export interface InspectionRecord {
  id: string;
  type: DefectType;
  severity: Severity;
  latitude: number;
  longitude: number;
  location: string;
  timestamp: string;
  confidence: number;
  status: ReviewStatus;
  notes: string;
  image: string;
}
export interface InspectionFilters {
  search: string;
  type: string;
  severity: string;
  status: string;
}
