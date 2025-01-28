export type ToolCategory = 'HTTP' | 'DATABASE' | 'INTEGRATION' | 'EXPORT';

export interface RegisteredTool {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  endpointOrCommand: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  orgScope: string;
  projectScope: string;
  requiredEnvVars: string[];
  isSandboxed: boolean;
  status: 'ACTIVE' | 'DEPRECATED' | 'TESTING';
  callCount: number;
  lastExecuted?: string;
  mockResponseSchema: string;
}

export interface ToolExecutionStep {
  id: string;
  timestamp: string;
  toolId: string;
  toolName: string;
  inputParams: Record<string, unknown>;
  outputResult: Record<string, unknown> | string;
  status: 'SUCCESS' | 'FAILURE' | 'SANDBOXED_MOCK';
  tokensConsumed: number;
  latencyMs: number;
  isDeferredRetrieval?: boolean;
}

export interface AgentSessionTrace {
  sessionId: string;
  query: string;
  deferredRetrievalSavedQueries: number; // e.g. from 5.2 down to 2.1
  tokensSavedPct: number;
  steps: ToolExecutionStep[];
}
