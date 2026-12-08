import type { ResultsTableProps } from '../../src/types/results-table';

type ResultsContext = Pick<ResultsTableProps, 'scenario' | 'limitations'>;

// @ts-expect-error A comparison requires a scenario.
export const noScenario: ResultsContext = {
  limitations: ['Fixture limitation'],
};

// @ts-expect-error A comparison requires limitations.
export const noLimitations: ResultsContext = { scenario: 'Fixture scenario' };
