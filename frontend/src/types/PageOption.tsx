import { ReactNode } from "react";

export type PageOption = {
  name: 'Home' | 'Archived';
  pageTitle: string;
  icon: ReactNode;
};