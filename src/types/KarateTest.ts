export interface KarateTest {
  id: string;
  name: string;
  path: string;
  category: string;
  enabled: boolean;
  dataFiles?: string[];
  descriptionFiles?: string[];
  scenarios: string[];
}

export interface KarateFeatureTest {
  feature: string;
  scenarioName: string;
  category: string;
  dataFiles: string[];
  descriptionFiles: string[];
}

export interface KarateTestsResult {
  [category: string]: KarateFeatureTest[];
}

export interface TestExecutionResult {
  success: boolean;
  feature: string;
  report?: string;
  output?: string;
  error?: string;
  duration?: number;
}
