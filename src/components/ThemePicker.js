export default function ThemePicker({ theme, setTheme }) {
  const themes = [
    { key:"light", label:"Light" },
    { key:"dark", label:"Dark" },
    { key:"pastel", label:"Pastel" },
    { key:"forest", label:"Forest" }
  ];
  return (
    <select value={theme} onChange={e=>setTheme(e.target.value)}>
      {themes.map(t => (
        <option key={t.key} value={t.key}>{t.label}</option>
      ))}
    </select>
  );
}
