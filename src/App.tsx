import { useState } from 'react';
import { COLORS, LAYOUT } from './config/theme';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import DashboardPage from './components/DashboardPage';
import ListsPage from './components/ListsPage';
import ContactsPage from './components/ContactsPage';
import CampaignsPage from './components/CampaignsPage';
import TemplateEditorPage from './components/TemplateEditorPage';
import AutomationsPage from './components/AutomationsPage';
import SettingsPage from './components/SettingsPage';

type Page = 'dashboard' | 'lists' | 'contacts' | 'campaigns' | 'template-editor' | 'automations' | 'settings';

const pageTitles: Record<Page, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Panoramica delle tue campagne email' },
  lists: { title: 'Liste & Nicchie', subtitle: 'Gestisci i tuoi gruppi di contatti' },
  contacts: { title: 'Contatti', subtitle: 'Visualizza e gestisci i lead della lista' },
  campaigns: { title: 'Campagne Email', subtitle: 'Crea, programma e monitora le tue campagne' },
  'template-editor': { title: 'Template Editor', subtitle: 'Crea email professionali con editor visuale' },
  automations: { title: 'Automazioni', subtitle: 'Sequenze automatiche e drip campaigns' },
  settings: { title: 'Impostazioni', subtitle: 'SMTP, team, account e configurazioni' },
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [activeListId, setActiveListId] = useState<string | null>(null);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const handleOpenList = (listId: string) => {
    setActiveListId(listId);
    setCurrentPage('contacts');
  };

  const handleBackToLists = () => {
    setActiveListId(null);
    setCurrentPage('lists');
  };

  const { title, subtitle } = pageTitles[currentPage];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: COLORS.bg }}>
      {/* Sidebar */}
      <Sidebar currentPage={currentPage} onNavigate={(page) => {
        if (page !== 'contacts') setActiveListId(null);
        setCurrentPage(page);
      }} />

      {/* Main content */}
      <div style={{
        marginLeft: LAYOUT.sidebarWidth,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        minHeight: '100vh',
      }}>
        <TopBar title={title} subtitle={subtitle} />

        <main style={{ flex: 1, overflowY: 'auto', background: COLORS.bg }}>
          {currentPage === 'dashboard' && <DashboardPage />}
          {currentPage === 'lists' && <ListsPage onOpenList={handleOpenList} />}
          {currentPage === 'contacts' && activeListId && (
            <ContactsPage listId={activeListId} onBack={handleBackToLists} />
          )}
          {currentPage === 'contacts' && !activeListId && <ListsPage onOpenList={handleOpenList} />}
          {currentPage === 'campaigns' && (
            <CampaignsPage onCreateTemplate={() => setCurrentPage('template-editor')} />
          )}
          {currentPage === 'template-editor' && <TemplateEditorPage />}
          {currentPage === 'automations' && <AutomationsPage />}
          {currentPage === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}

export default App;
