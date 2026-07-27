export type IdeaFormat = "reel" | "carousel";
export type IdeaStatus = "new" | "used";

export interface IdeaRecord {
  id: string;
  text: string;
  pillar: string | null;
  format: IdeaFormat;
  tags: string[];
  status: IdeaStatus;
  createdAt: string;
  usedAt: string | null;
}
