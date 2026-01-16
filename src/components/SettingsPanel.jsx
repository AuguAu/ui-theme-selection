import { useSettings } from '../context/SettingsContext';

const SettingsPanel = () => {
  const { settings, updateTheme, updateLanguage, resetSettings } = useSettings();

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px 0' }}>
      <h3>Settings Panel</h3>
      
      <div style={{ marginBottom: '10px' }}>
        <strong>Theme: </strong>
        <button 
          onClick={() => updateTheme('light')}
          disabled={settings.theme === 'light'}
        >
          Light
        </button>
        <button 
          onClick={() => updateTheme('dark')}
          disabled={settings.theme === 'dark'}
          style={{ marginLeft: '5px' }}
        >
          Dark
        </button>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <strong>Language: </strong>
        <select 
          value={settings.language} 
          onChange={(e) => updateLanguage(e.target.value)}
        >
          <option value="en">English (EN)</option>
          <option value="th">ไทย (TH)</option>
        </select>
      </div>

      <button 
        onClick={resetSettings}
        style={{ backgroundColor: 'black', color: 'white', marginTop: '10px' }}
      >
        Reset to Defaults
      </button>
    </div>
  );
};

export default SettingsPanel;