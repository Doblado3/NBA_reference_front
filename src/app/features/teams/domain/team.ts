export type Conference = 'East' | 'West';

export interface Team {
  readonly id: number;
  readonly fullName: string;
  readonly abbreviation: string;
  readonly conference: Conference;
}

