export interface ResultsTableProps {
  caption: string;
  methodHeading: string;
  waitHeading: string;
  rows: readonly { strategy: string; minutes: number | null }[];
  scenario: string;
  limitations: readonly string[];
  unavailable: string;
  pending?: string;
}
