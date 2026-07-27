interface HeaderProps {
  currentTitle: string;
  volumeName: string;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleSidebar: () => void;
  sidebarHidden: boolean;
}

export default function Header({
  currentTitle,
  volumeName,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onToggleSidebar,
  sidebarHidden,
}: HeaderProps) {
  return (
    <header className={`header ${sidebarHidden ? 'sidebar-hidden' : ''}`}>
      <div className="header-left">
        <button className="toggle-sidebar-btn" onClick={onToggleSidebar} title="Toggle sidebar">
          {sidebarHidden ? '☰' : '✕'}
        </button>
        <span className="header-title glow-text">{'>'} DARK_WEB_HUNTER</span>
        <span className="header-chapter">
          {volumeName} / {currentTitle}
        </span>
      </div>
      <div className="header-right">
        <button className="nav-btn" onClick={onPrev} disabled={!hasPrev}>
          ← prev
        </button>
        <button className="nav-btn" onClick={onNext} disabled={!hasNext}>
          next →
        </button>
      </div>
    </header>
  );
}
