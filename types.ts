export enum Country {
  UK = "United Kingdom",
  Australia = "Australia",
  Canada = "Canada"
}

export interface University {
  id: number;
  name: string;
  country: Country;
  qsRanking2025: string;
  keyStrengths: string[];
  applicationNuances: string;
  fundingOutlook: string;
  courseLink: string;
  details: {
    programFocus: string;
    admissions: string;
    funding: string;
  };
}

export interface PhDModel {
  feature: string;
  canada: string;
  uk: string;
  australia: string;
}

export type View = 'welcome' | 'comparison' | 'explorer' | 'guide' | 'shortlist';

export interface Message {
    text: string;
    isUser: boolean;
}