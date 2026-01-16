import { useSettings } from '../context/SettingsContext';

const PreviewCard = () => {
  const { settings } = useSettings();

  const messages = {
    en: "This is your preference preview.",
    th: "นี่คือหน้าตัวอย่างการตั้งค่า"
  };

  return (
    <div className="preview-card" style={{ 
      padding: '20px', 
      borderRadius: '8px',
      border: '1px solid',
      marginTop: '20px'
    }}>
      <h3>Preview</h3>
      <p><strong>Current Theme:</strong> {settings.theme}</p>
      <p><strong>Current Language:</strong> {settings.language.toUpperCase()}</p>
      <hr />
      <p><em>{messages[settings.language]}</em></p>
    </div>
  );
};

export default PreviewCard;