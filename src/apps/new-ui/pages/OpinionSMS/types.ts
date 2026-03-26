export type CustomerItem = {
  id: number;
  img?: string;
  checked?: boolean;
  title: string;
  description?: string;
};

export type FormItem = {
  id: number;
  img?: string;
  checked?: boolean;
  title: string;
  description?: string;
  questions?: { id: number; title: string; choices?: string[] }[];
};

export type CreatedSurvey = {
  id: string;
  customer: CustomerItem;
  form: FormItem;
  createdAt: string;
};
