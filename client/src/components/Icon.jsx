export default function Icon({ name, size = 19 }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4 4"/></>,
    user: <><circle cx="12" cy="8" r="3.4"/><path d="M5.5 20c.5-3.5 2.7-5.3 6.5-5.3s6 1.8 6.5 5.3"/></>,
    heart: <path d="M20.5 8.8c0 4.1-8.5 10-8.5 10s-8.5-5.9-8.5-10A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.8Z"/>,
    bag: <><path d="M4.5 8h15l1 12h-17l1-12Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    filter: <><path d="M3 6h18M6 12h12m-9 6h6"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/></>,
    arrow: <><path d="M4 12h15M13 6l6 6-6 6"/></>,
    chevron: <path d="m7 10 5 5 5-5"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
