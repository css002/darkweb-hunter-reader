import { useState, useEffect, useCallback, useRef } from 'react';
import MatrixRain from './components/MatrixRain';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MarkdownRenderer from './components/MarkdownRenderer';
import type { NovelData } from './types';
import novelData from './data/chapters.json';

const data = novelData as unknown as NovelData;
const STORAGE_KEY = 'darkweb-hunter-progress';

function getStoredChapter(): number {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const id = parseInt(stored, 10);
      if (id >= 1 && id <= 370) return id;
    }
  } catch {
    // ignore
  }
  return 1;
}

export default function App() {
  const [currentChapterId, setCurrentChapterId] = useState(getStoredChapter);
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const currentChapter = data.chapters.find(c => c.id === currentChapterId) || data.chapters[0];
  const currentIndex = data.chapters.findIndex(c => c.id === currentChapterId);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < data.chapters.length - 1;

  // Save progress
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(currentChapterId));
  }, [currentChapterId]);

  // Scroll to top on chapter change
  useEffect(() => {
    contentRef.current?.scrollTo(0, 0);
  }, [currentChapterId]);

  const goTo = useCallback((id: number) => {
    setCurrentChapterId(id);
  }, []);

  const goPrev = useCallback(() => {
    if (hasPrev) setCurrentChapterId(data.chapters[currentIndex - 1].id);
  }, [hasPrev, currentIndex]);

  const goNext = useCallback(() => {
    if (hasNext) setCurrentChapterId(data.chapters[currentIndex + 1].id);
  }, [hasNext, currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goPrev, goNext]);

  return (
    <>
      <MatrixRain />
      <div className="app-layout">
        <Sidebar
          volumes={data.volumes}
          chapters={data.chapters}
          currentChapterId={currentChapterId}
          onSelectChapter={goTo}
          hidden={sidebarHidden}
        />

        {!sidebarHidden && window.innerWidth <= 768 && (
          <div className="mobile-overlay" onClick={() => setSidebarHidden(true)} />
        )}

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <Header
            currentTitle={currentChapter.title}
            volumeName={currentChapter.volumeName}
            hasPrev={hasPrev}
            hasNext={hasNext}
            onPrev={goPrev}
            onNext={goNext}
            onToggleSidebar={() => setSidebarHidden(prev => !prev)}
            sidebarHidden={sidebarHidden}
          />

          <main className="main-content" ref={contentRef}>
            <div className="reader-content">
              <MarkdownRenderer content={currentChapter.content} />

              <div className="bottom-nav">
                <button className="nav-btn" onClick={goPrev} disabled={!hasPrev}>
                  ← 上一章
                </button>
                <span className="bottom-nav-info">
                  [{currentChapter.id} / {data.chapters.length}]
                </span>
                <button className="nav-btn" onClick={goNext} disabled={!hasNext}>
                  下一章 →
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
