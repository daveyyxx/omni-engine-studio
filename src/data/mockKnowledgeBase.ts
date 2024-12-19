import { DocumentSource, DocumentChunk } from '../types/rag';
import { RegisteredTool } from '../types/tools';
import { TelemetryMetric, IngestionLog } from '../types/observability';

export const INITIAL_DOCUMENTS: DocumentSource[] = [
  {
    id: 'doc-hr-01',
    title: 'Enterprise Employee Onboarding & Leave Policy 2026',
    category: 'Human Resources',
    fileType: 'PDF',
    rawText: `Enterprise HR Policy Manual (v4.2)
Section 1: Onboarding Protocol
New employees must complete SOC-2 security awareness training within the first 14 calendar days of employment. Workday accounts are scaffolded automatically upon HR ticket approval. Equipment allocation requires approval from the IT Infrastructure department.

Section 2: PTO and Leave Requests
Full-time employees accrue 2.08 paid days off (PTO) per calendar month, accumulating up to 25 days annually. Parental leave provides 16 weeks of fully paid leave for primary caregivers and 8 weeks for secondary caregivers. All leave requests must be submitted through the HR Copilot or Workday portal at least 5 business days in advance.

Section 3: Remote Work & Stipends
Employees working remotely receive a monthly home office allowance of $150 to cover high-speed internet and ergonomic workspace supplies. Expense reimbursements are processed bi-weekly via ADP portal.`,
    chunkCount: 3,
    uploadDate: '2026-03-01',
    indexingTimeMs: 240,
  },
  {
    id: 'doc-tech-02',
    title: 'Multi-Tenant Knowledge Base & Tool Sandbox Architecture',
    category: 'Architecture',
    fileType: 'DOCX',
    rawText: `Multi-Tenant KB Service Architecture Spec (AlphaBeta Consulting)
Overview:
The Multi-Tenant KB service exposes CRUD and versioning APIs built with FastAPI, PostgreSQL (pgvector extension), and Redis for real-time pub/sub queuing. 

Hybrid Retrieval Pipeline:
Retrieval combines pgvector dense vector cosine similarity with BM25 sparse keyword matching using Reciprocal Rank Fusion (RRF). Metadata filters (Strict, Loose, None) enforce tenant isolation at the database query level. An optional XGBoost reranking pass evaluates recency and query intent weighting, yielding a 12 percentage point increase in top-1 accuracy while reducing LLM context tokens by 35%.

Tool Registry & KB as a Tool:
The Orchestration Engine introduces 'KB as a Tool' invocation, deferring vector search until explicit retrieval tool intent is triggered. This reduces average KB queries per chat session from 5.2 to 2.1. Tool executions run in isolated sandboxes with tenant-scoped credentials for Slack, Jira Graph API, and SQL runners.`,
    chunkCount: 3,
    uploadDate: '2026-04-12',
    indexingTimeMs: 310,
  },
  {
    id: 'doc-fin-03',
    title: 'UBA Enterprise GenAI Chatbot Security & Hallucination Guardrails',
    category: 'Compliance',
    fileType: 'PDF',
    rawText: `United Bank of Africa - GenAI Security & Factuality Guidelines
1. Hallucination Evaluation Module (HHEM):
Every RAG response generated for customer-facing banking chatbots must pass through the Hallucination Evaluation Module (HHEM). The HHEM model generates a Factual Consistency Score (FCS) using a finetuned cross-encoder model running on TensorFlow Serving and FastAPI.

2. FCS Thresholds:
Responses with an FCS below 82% are automatically flagged, and fallback mitigation prompts are appended to ensure factual grounding. Inline citations map directly to document corpus chunk IDs.

3. Scaffolding UI Packages:
Developers can scaffold customizable React-based GenAI chatbot interfaces using open-source create-ui packages with integrated API authentication (Customer ID, Corpus ID, API key).`,
    chunkCount: 3,
    uploadDate: '2026-05-20',
    indexingTimeMs: 190,
  }
];

export const INITIAL_CHUNKS: DocumentChunk[] = [
  {
    id: 'chunk-hr-1',
    docId: 'doc-hr-01',
    docTitle: 'Enterprise Employee Onboarding & Leave Policy 2026',
    content: 'New employees must complete SOC-2 security awareness training within the first 14 calendar days of employment. Workday accounts are scaffolded automatically upon HR ticket approval.',
    startIndex: 0,
    endIndex: 215,
    tokenCount: 42,
    metadata: {
      category: 'Human Resources',
      strictTag: 'HR-PRIV-RESTRICTED',
      author: 'HR Policy Team',
      updatedAt: '2026-03-01'
    },
    vectorEmbeddings: [0.85, 0.12, 0.44, 0.91]
  },
  {
    id: 'chunk-hr-2',
    docId: 'doc-hr-01',
    docTitle: 'Enterprise Employee Onboarding & Leave Policy 2026',
    content: 'Full-time employees accrue 2.08 paid days off (PTO) per calendar month, accumulating up to 25 days annually. Parental leave provides 16 weeks of fully paid leave for primary caregivers and 8 weeks for secondary caregivers.',
    startIndex: 216,
    endIndex: 480,
    tokenCount: 48,
    metadata: {
      category: 'Human Resources',
      strictTag: 'HR-GENERAL',
      author: 'HR Policy Team',
      updatedAt: '2026-03-01'
    },
    vectorEmbeddings: [0.72, 0.33, 0.81, 0.45]
  },
  {
    id: 'chunk-tech-1',
    docId: 'doc-tech-02',
    docTitle: 'Multi-Tenant Knowledge Base & Tool Sandbox Architecture',
    content: 'Retrieval combines pgvector dense vector cosine similarity with BM25 sparse keyword matching using Reciprocal Rank Fusion (RRF). Metadata filters enforce tenant isolation. XGBoost reranking pass boosts top-1 accuracy by 12 pp and cuts LLM context tokens by 35%.',
    startIndex: 180,
    endIndex: 460,
    tokenCount: 54,
    metadata: {
      category: 'Architecture',
      strictTag: 'TECH-CONFIDENTIAL',
      author: 'Ajayi David (Lead Engineer)',
      updatedAt: '2026-04-12'
    },
    vectorEmbeddings: [0.94, 0.88, 0.12, 0.77]
  },
  {
    id: 'chunk-tech-2',
    docId: 'doc-tech-02',
    docTitle: 'Multi-Tenant Knowledge Base & Tool Sandbox Architecture',
    content: "The Orchestration Engine introduces 'KB as a Tool' invocation, deferring vector search until explicit retrieval tool intent is triggered. This reduces average KB queries per chat session from 5.2 to 2.1, saving downstream tokens.",
    startIndex: 461,
    endIndex: 720,
    tokenCount: 49,
    metadata: {
      category: 'Architecture',
      strictTag: 'TECH-CONFIDENTIAL',
      author: 'Ajayi David (Lead Engineer)',
      updatedAt: '2026-04-12'
    },
    vectorEmbeddings: [0.91, 0.76, 0.25, 0.83]
  },
  {
    id: 'chunk-fin-1',
    docId: 'doc-fin-03',
    docTitle: 'UBA Enterprise GenAI Chatbot Security & Hallucination Guardrails',
    content: 'Every RAG response generated for customer-facing banking chatbots must pass through the Hallucination Evaluation Module (HHEM). The HHEM model generates a Factual Consistency Score (FCS) using FastAPI and TensorFlow Serving.',
    startIndex: 0,
    endIndex: 250,
    tokenCount: 45,
    metadata: {
      category: 'Compliance',
      strictTag: 'FIN-AUDIT-STRICT',
      author: 'Security Standards Board',
      updatedAt: '2026-05-20'
    },
    vectorEmbeddings: [0.65, 0.45, 0.92, 0.88]
  }
];

export const INITIAL_TOOLS: RegisteredTool[] = [
  {
    id: 'tool-slack-01',
    name: 'Slack Message Dispatcher',
    category: 'INTEGRATION',
    description: 'Sends notifications or automated workflow updates to enterprise Slack channels via OAuth2 webhook.',
    endpointOrCommand: 'https://slack.com/api/chat.postMessage',
    method: 'POST',
    orgScope: 'AlphaBeta Org',
    projectScope: 'Global Workflows',
    requiredEnvVars: ['SLACK_BOT_TOKEN', 'SLACK_CHANNEL_ID'],
    isSandboxed: true,
    status: 'ACTIVE',
    callCount: 1420,
    lastExecuted: '2 mins ago',
    mockResponseSchema: '{"ok": true, "channel": "C012345", "ts": "1710002.00"}'
  },
  {
    id: 'tool-jira-02',
    name: 'Jira Ticket Creator',
    category: 'INTEGRATION',
    description: 'Scaffolds Jira software tickets with auto-populated summary, description, priority, and assignee.',
    endpointOrCommand: 'https://jira.enterprise.com/rest/api/3/issue',
    method: 'POST',
    orgScope: 'AlphaBeta Org',
    projectScope: 'Engineering & HR',
    requiredEnvVars: ['JIRA_API_TOKEN', 'JIRA_USER_EMAIL'],
    isSandboxed: true,
    status: 'ACTIVE',
    callCount: 890,
    lastExecuted: '15 mins ago',
    mockResponseSchema: '{"id": "10042", "key": "ENG-4821", "self": "https://jira/rest/api/3/issue/10042"}'
  },
  {
    id: 'tool-sql-03',
    name: 'Postgres Tenant Analytics Query',
    category: 'DATABASE',
    description: 'Executes read-only SQL queries against tenant database to summarize metrics and token consumption.',
    endpointOrCommand: 'SELECT tenant_id, sum(tokens_consumed) FROM tool_telemetry GROUP BY 1;',
    method: 'POST',
    orgScope: 'System Admin',
    projectScope: 'Telemetry & Quota',
    requiredEnvVars: ['DATABASE_URL_READONLY'],
    isSandboxed: true,
    status: 'ACTIVE',
    callCount: 3410,
    lastExecuted: 'Just now',
    mockResponseSchema: '{"rows": [{"tenant_id": "tenant-alpha", "tokens": 421000}], "count": 1}'
  },
  {
    id: 'tool-export-04',
    name: 'Doc/PDF Exporter Module',
    category: 'EXPORT',
    description: 'Transforms markdown context and RAG report streams into structured PDF/Word document downloads.',
    endpointOrCommand: 'https://api.export-service.internal/v1/generate-pdf',
    method: 'POST',
    orgScope: 'AlphaBeta Org',
    projectScope: 'Customer Reports',
    requiredEnvVars: ['EXPORT_SERVICE_KEY'],
    isSandboxed: true,
    status: 'ACTIVE',
    callCount: 512,
    lastExecuted: '1 hour ago',
    mockResponseSchema: '{"status": "SUCCESS", "download_url": "https://s3.amazonaws.com/exports/report-481.pdf"}'
  }
];

export const INITIAL_TELEMETRY: TelemetryMetric[] = [
  { timestamp: '10:00', p50IndexingMs: 82, p95IndexingMs: 90, hitRatePrecision: 0.81, hitRateRecall: 0.78, tokensConsumed: 12000, tokensSavedContext: 4200, embeddingDriftScore: 0.02, activeWorkers: 12, costPerDocUsd: 0.018 },
  { timestamp: '10:30', p50IndexingMs: 64, p95IndexingMs: 72, hitRatePrecision: 0.84, hitRateRecall: 0.82, tokensConsumed: 18500, tokensSavedContext: 6480, embeddingDriftScore: 0.03, activeWorkers: 16, costPerDocUsd: 0.017 },
  { timestamp: '11:00', p50IndexingMs: 45, p95IndexingMs: 51, hitRatePrecision: 0.89, hitRateRecall: 0.86, tokensConsumed: 24000, tokensSavedContext: 8400, embeddingDriftScore: 0.02, activeWorkers: 20, costPerDocUsd: 0.015 },
  { timestamp: '11:30', p50IndexingMs: 28, p95IndexingMs: 32, hitRatePrecision: 0.93, hitRateRecall: 0.90, tokensConsumed: 31000, tokensSavedContext: 10850, embeddingDriftScore: 0.01, activeWorkers: 24, costPerDocUsd: 0.014 },
  { timestamp: '12:00', p50IndexingMs: 22, p95IndexingMs: 25, hitRatePrecision: 0.96, hitRateRecall: 0.94, tokensConsumed: 42000, tokensSavedContext: 14700, embeddingDriftScore: 0.01, activeWorkers: 32, costPerDocUsd: 0.012 }
];

export const INITIAL_INGESTION_LOGS: IngestionLog[] = [
  { id: 'log-1', documentName: 'HR_Onboarding_2026.pdf', fileSizeKb: 1420, chunkStrategy: 'Sentence (len: 2.5k, overlap: 500)', ocrApplied: true, status: 'SUCCESS', indexingTimeMs: 24, timestamp: '11:58 AM' },
  { id: 'log-2', documentName: 'MultiTenant_Architecture.docx', fileSizeKb: 890, chunkStrategy: 'Sentence (len: 2.5k, overlap: 500)', ocrApplied: false, status: 'SUCCESS', indexingTimeMs: 22, timestamp: '11:55 AM' },
  { id: 'log-3', documentName: 'Banking_Compliance_Security.pdf', fileSizeKb: 2150, chunkStrategy: 'Sentence (len: 2.5k, overlap: 500)', ocrApplied: true, status: 'SUCCESS', indexingTimeMs: 25, timestamp: '11:42 AM' },
  { id: 'log-4', documentName: 'Quarterly_Financials_Q1.csv', fileSizeKb: 340, chunkStrategy: 'Naive (len: 1.0k, overlap: 200)', ocrApplied: false, status: 'SUCCESS', indexingTimeMs: 18, timestamp: '11:30 AM' }
];
