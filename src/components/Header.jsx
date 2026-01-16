import { useSettings } from '../context/SettingsContext';

const Header = () => {
  const { settings } = useSettings();

  const text = {
    en: "Welcome",
    th: "ยินดีต้อนรับ"
  };

  return (
    <header style={{ padding: '20px', borderBottom: '1px solid gray' }}>
      <h1>{text[settings.language]}</h1>
    </header>
  );
};

export default Header;