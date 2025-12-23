import { Task } from './types';

export const UNIVERSAL_PASSWORD = 'base25';
export const ALLOWED_DOMAIN = '@transmagnabosco.com.br';

/**
 * PASSO A PASSO PARA CONECTAR:
 * 1. Crie o script na sua Planilha Google (Extensões > Apps Script).
 * 2. Faça o Deploy (Implantar) como Web App.
 * 3. Copie a URL que começa com 'https://script.google.com/...'
 * 4. Cole essa URL dentro das aspas abaixo, substituindo o texto.
 */
export const GOOGLE_SHEET_API_URL =
  'https://script.google.com/macros/s/AKfycbxyi8hCBmzfJ72EslVt7UWUEhsO3CqeBhIZr-i_CRhBiFVjCunYuHmzmQIvzqFdRzOo/exec';

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    projectName: 'Expansão Frota',
    taskName: 'Manutenção Preventiva',
    sector: 'Operacional',
    responsible: 'João Silva',
    startDate: '2024-10-01',
    dueDate: '2024-12-31',
    status: 'doing',
    createdAt: '2024-10-01',
  },
];

export const SECTORS = [
  'Operacional',
  'Logística',
  'RH',
  'Financeiro',
  'TI',
  'Manutenção',
];
