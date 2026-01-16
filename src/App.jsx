import { SettingsProvider, useSettings } from './context/SettingsContext';
import Header from './components/Header';
import SettingsPanel from './components/SettingsPanel';
import PreviewCard from './components/PreviewCard';
import './App.css'; 

const MainApp = () => {
  const { settings } = useSettings();

  return (
    <div className={`app-container app-${settings.theme}`}>
      <div className="content-wrapper">
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
};

function App() {
  return (
    <SettingsProvider>
      <MainApp />
    </SettingsProvider>
  );
}

export default App;