export interface Suggestion {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date;
  status: string;
  likes?: number; // facultatif mais utile pour Like
}
