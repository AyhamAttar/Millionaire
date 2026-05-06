export type Question = {
  id?: string;
  level?: number;
  question?: string;
  category?: string;
  answers?: Answer[];
};

export type Answer = {
  answer?: string;
  value?: boolean;
  order?: number;
};
