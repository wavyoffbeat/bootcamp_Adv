import { AppProvider } from './app/AppContext';
import { useRoute } from './app/router';
import { AppLayout } from './components/AppLayout';
import { ChatPage } from './pages/ChatPage';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';

export default function App() {
  const route = useRoute();
  return (
    <AppProvider>
      <AppLayout route={route}>
        {route === 'home' && <HomePage />}
        {route === 'chat' && <ChatPage />}
        {route === 'search' && <SearchPage />}
      </AppLayout>
    </AppProvider>
  );
}
