export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  avatar: string;
  lastLogin: string;
}

export interface ContactList {
  id: string;
  name: string;
  description: string;
  contactCount: number;
  createdAt: string;
  updatedAt: string;
  color: string;
  tags: string[];
}

export interface Contact {
  id: string;
  listId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  status: 'active' | 'unsubscribed' | 'bounced' | 'pending';
  addedAt: string;
  tags: string[];
}

export interface Campaign {
  id: string;
  name: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  listId: string;
  listName: string;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused';
  scheduledAt?: string;
  sentAt?: string;
  stats: {
    sent: number;
    delivered: number;
    opened: number;
    clicked: number;
    bounced: number;
    unsubscribed: number;
    spamReports: number;
  };
  templateId?: string;
  createdAt: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  createdAt: string;
  updatedAt: string;
  thumbnail?: string;
}

export interface SmtpProfile {
  id: string;
  name: string;
  type: 'ionos' | 'gmail' | 'custom';
  fromName: string;
  fromEmail: string;
  host: string;
  port: number;
  username: string;
  encryption: 'SSL' | 'TLS' | 'none';
  isDefault: boolean;
  isVerified: boolean;
}

export interface Automation {
  id: string;
  name: string;
  trigger: string;
  status: 'active' | 'paused' | 'draft';
  steps: number;
  enrolled: number;
  completed: number;
  createdAt: string;
}

// Mock current user
export const currentUser: User = {
  id: 'u1',
  name: 'Domenico Cirillo',
  email: 'cirillodomenico16@gmail.com',
  role: 'admin',
  avatar: 'DC',
  lastLogin: '2026-04-26T10:00:00Z',
};

// Mock contact lists
export const mockLists: ContactList[] = [
  { id: 'l1', name: 'Agenzie Immobiliari Milano', description: 'Lead agenzie zona Milano e hinterland', contactCount: 342, createdAt: '2026-03-01', updatedAt: '2026-04-20', color: '#40C4A8', tags: ['real-estate', 'milano'] },
  { id: 'l2', name: 'Dentisti Lombardia', description: 'Studi dentistici in tutta la Lombardia', contactCount: 189, createdAt: '2026-03-10', updatedAt: '2026-04-18', color: '#3B82F6', tags: ['dental', 'healthcare'] },
  { id: 'l3', name: 'Palestre & Fitness', description: 'Centri fitness e personal trainer', contactCount: 274, createdAt: '2026-03-15', updatedAt: '2026-04-22', color: '#8B5CF6', tags: ['fitness', 'wellness'] },
  { id: 'l4', name: 'Ristoranti Roma', description: 'Ristoranti e locali nella capitale', contactCount: 521, createdAt: '2026-02-20', updatedAt: '2026-04-25', color: '#F59E0B', tags: ['food', 'roma'] },
  { id: 'l5', name: 'B&B e Hotel Toscana', description: 'Strutture ricettive in Toscana', contactCount: 98, createdAt: '2026-04-01', updatedAt: '2026-04-23', color: '#EF4444', tags: ['hospitality', 'toscana'] },
  { id: 'l6', name: 'E-commerce Fashion', description: 'Negozi online abbigliamento e moda', contactCount: 156, createdAt: '2026-04-05', updatedAt: '2026-04-24', color: '#EC4899', tags: ['ecommerce', 'fashion'] },
];

// Mock contacts
export const mockContacts: Contact[] = [
  { id: 'c1', listId: 'l1', firstName: 'Marco', lastName: 'Rossi', email: 'marco.rossi@immobiliare.it', phone: '+39 02 1234567', company: 'Rossi Immobiliare', status: 'active', addedAt: '2026-03-01', tags: ['hot-lead'] },
  { id: 'c2', listId: 'l1', firstName: 'Giulia', lastName: 'Ferrari', email: 'g.ferrari@casapiù.it', phone: '+39 02 9876543', company: 'CasaPiù', status: 'active', addedAt: '2026-03-02', tags: [] },
  { id: 'c3', listId: 'l1', firstName: 'Andrea', lastName: 'Bianchi', email: 'andrea@bianchicase.com', company: 'Bianchi Case', status: 'unsubscribed', addedAt: '2026-03-05', tags: [] },
  { id: 'c4', listId: 'l1', firstName: 'Silvia', lastName: 'Conti', email: 'silvia.conti@remax.it', phone: '+39 335 1234567', company: 'RE/MAX', status: 'active', addedAt: '2026-03-10', tags: ['premium'] },
  { id: 'c5', listId: 'l1', firstName: 'Luca', lastName: 'Marini', email: 'luca.marini@tecnoagenzia.it', company: 'TecnoAgenzia', status: 'bounced', addedAt: '2026-03-12', tags: [] },
  { id: 'c6', listId: 'l2', firstName: 'Dr. Paolo', lastName: 'Verdi', email: 'dr.verdi@studiodentle.it', phone: '+39 02 5555555', company: 'Studio Dentale Verdi', status: 'active', addedAt: '2026-03-10', tags: [] },
  { id: 'c7', listId: 'l2', firstName: 'Dr.ssa Maria', lastName: 'Neri', email: 'mneri@odontoiatria.it', company: 'Centro Odontoiatrico Neri', status: 'active', addedAt: '2026-03-11', tags: ['hot-lead'] },
];

// Mock campaigns
export const mockCampaigns: Campaign[] = [
  {
    id: 'camp1', name: 'Promo Aprile - Agenzie', subject: '🏠 Scopri come triplicare i tuoi lead in 30 giorni', fromName: 'Nexus Digital', fromEmail: 'outreach@nexusdigital.it', listId: 'l1', listName: 'Agenzie Immobiliari Milano',
    status: 'sent', sentAt: '2026-04-15T10:00:00Z',
    stats: { sent: 342, delivered: 335, opened: 189, clicked: 67, bounced: 7, unsubscribed: 3, spamReports: 0 },
    createdAt: '2026-04-10',
  },
  {
    id: 'camp2', name: 'Newsletter Dentisti Q2', subject: 'Come aumentare i pazienti con il digitale', fromName: 'Nexus Digital', fromEmail: 'outreach@nexusdigital.it', listId: 'l2', listName: 'Dentisti Lombardia',
    status: 'scheduled', scheduledAt: '2026-04-28T09:00:00Z',
    stats: { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, spamReports: 0 },
    createdAt: '2026-04-20',
  },
  {
    id: 'camp3', name: 'Offerta Palestre Estate', subject: '💪 Porta la tua palestra online prima dell\'estate', fromName: 'Nexus Digital', fromEmail: 'info@fromnexus.com', listId: 'l3', listName: 'Palestre & Fitness',
    status: 'draft',
    stats: { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0, spamReports: 0 },
    createdAt: '2026-04-22',
  },
  {
    id: 'camp4', name: 'Ristoranti Roma - Sequenza 1', subject: 'Il tuo ristorante merita più prenotazioni online', fromName: 'Team Nexus', fromEmail: 'outreach@nexusdigital.it', listId: 'l4', listName: 'Ristoranti Roma',
    status: 'sending',
    stats: { sent: 310, delivered: 305, opened: 142, clicked: 48, bounced: 5, unsubscribed: 2, spamReports: 1 },
    createdAt: '2026-04-24',
  },
];

// Mock SMTP profiles
export const mockSmtpProfiles: SmtpProfile[] = [
  { id: 's1', name: 'Ionos Nexus Outreach', type: 'ionos', fromName: 'Nexus Digital', fromEmail: 'outreach@nexusdigital.it', host: 'smtp.ionos.it', port: 465, username: 'outreach@nexusdigital.it', encryption: 'SSL', isDefault: true, isVerified: true },
  { id: 's2', name: 'Ionos Info', type: 'ionos', fromName: 'Nexus Digital', fromEmail: 'info@fromnexus.com', host: 'smtp.ionos.it', port: 465, username: 'info@fromnexus.com', encryption: 'SSL', isDefault: false, isVerified: true },
  { id: 's3', name: 'Gmail Team', type: 'gmail', fromName: 'Team Nexus', fromEmail: 'nexusdigitalteam@gmail.com', host: 'smtp.gmail.com', port: 587, username: 'nexusdigitalteam@gmail.com', encryption: 'TLS', isDefault: false, isVerified: false },
];

// Mock automations
export const mockAutomations: Automation[] = [
  { id: 'a1', name: 'Welcome Sequence - Agenzie', trigger: 'Iscrizione lista', status: 'active', steps: 5, enrolled: 89, completed: 34, createdAt: '2026-03-20' },
  { id: 'a2', name: 'Follow-up dopo 3 giorni', trigger: 'Email aperta senza click', status: 'active', steps: 3, enrolled: 45, completed: 12, createdAt: '2026-04-01' },
  { id: 'a3', name: 'Re-engagement Inattivi', trigger: 'Nessuna apertura in 30gg', status: 'paused', steps: 4, enrolled: 0, completed: 0, createdAt: '2026-04-10' },
  { id: 'a4', name: 'Drip Dentisti - 7 giorni', trigger: 'Importazione lista', status: 'draft', steps: 7, enrolled: 0, completed: 0, createdAt: '2026-04-22' },
];

// Mock users
export const mockUsers: User[] = [
  { id: 'u1', name: 'Domenico Cirillo', email: 'cirillodomenico16@gmail.com', role: 'admin', avatar: 'DC', lastLogin: '2026-04-26T10:00:00Z' },
  { id: 'u2', name: 'Sofia Ricci', email: 'sofia@fromnexus.com', role: 'editor', avatar: 'SR', lastLogin: '2026-04-25T14:30:00Z' },
  { id: 'u3', name: 'Luca Moretti', email: 'luca@fromnexus.com', role: 'viewer', avatar: 'LM', lastLogin: '2026-04-24T09:15:00Z' },
];
