export const APP_NAME = 'LAYRA';
export const APP_TAGLINE = 'Beyond Retrieval, Into Reasoning';

export const NAV_ITEMS = [
  {
    id: 'workspace',
    name: 'AI Workspace',
    path: '/workspace',
    iconName: 'MessageSquareText',
    description: 'Immersive reasoning and contextual synthesis',
  },
  {
    id: 'knowledge',
    name: 'Knowledge Base',
    path: '/knowledge',
    iconName: 'Database',
    description: 'Connected and vectorized knowledge corpus',
  },
  {
    id: 'agents',
    name: 'AI Agents',
    path: '/agents',
    iconName: 'Bot',
    description: 'Multi-agent specialized intelligence ecosystem',
  },
  {
    id: 'workflows',
    name: 'Workflows',
    path: '/workflows',
    iconName: 'GitFork',
    description: 'Node-based visual reasoning pipelines',
  },
] as const;

export const SUPPORTED_FILE_TYPES = [
  { ext: 'PDF', mime: 'application/pdf', label: 'PDF Document' },
  { ext: 'DOCX', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', label: 'Word Document' },
  { ext: 'TXT', mime: 'text/plain', label: 'Plain Text' },
  { ext: 'CSV', mime: 'text/csv', label: 'CSV Spreadsheet' },
  { ext: 'XLSX', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', label: 'Excel Sheet' },
] as const;

export const DEMO_NOTICE = 'Simulation / Demo Data — Ready for FastAPI & LangGraph backend integration.';
