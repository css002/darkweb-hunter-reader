import { useState, useMemo } from 'react';
import type { Chapter, Volume } from '../types';

interface SidebarProps {
  volumes: Volume[];
  chapters: Chapter[];
  currentChapterId: number;
  onSelectChapter: (id: number) => void;
  hidden: boolean;
}

export default function Sidebar({ volumes, chapters, currentChapterId, onSelectChapter, hidden }: SidebarProps) {
  const [expandedVolumes, setExpandedVolumes] = useState<Set<number>>(() => {
    const current = chapters.find(c => c.id === currentChapterId);
    return new Set(current ? [current.volume] : [1]);
  });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChapters = useMemo(() => {
    if (!searchQuery.trim()) return null;
    return chapters.filter(c =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [chapters, searchQuery]);

  const toggleVolume = (volumeId: number) => {
    setExpandedVolumes(prev => {
      const next = new Set(prev);
      if (next.has(volumeId)) {
        next.delete(volumeId);
      } else {
        next.add(volumeId);
      }
      return next;
    });
  };

  const getVolumeChapters = (volumeId: number) => {
    return chapters.filter(c => c.volume === volumeId);
  };

  return (
    <aside className={`sidebar scanline-overlay ${hidden ? 'hidden' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo glow-text">暗网猎手</div>
        <div className="sidebar-subtitle">DARK_WEB_HUNTER v3.7.0</div>
      </div>

      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="$ grep -i 'chapter'..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="volume-list">
        {filteredChapters ? (
          <ul className="chapter-list">
            {filteredChapters.map(chapter => (
              <li
                key={chapter.id}
                className={`chapter-item ${chapter.id === currentChapterId ? 'active' : ''}`}
                onClick={() => onSelectChapter(chapter.id)}
                title={chapter.title}
              >
                {chapter.title}
              </li>
            ))}
            {filteredChapters.length === 0 && (
              <li className="chapter-item" style={{ color: 'var(--text-dim)', cursor: 'default' }}>
                // No results found
              </li>
            )}
          </ul>
        ) : (
          volumes.map(volume => (
            <div key={volume.id} className="volume-item">
              <div
                className="volume-header"
                onClick={() => toggleVolume(volume.id)}
              >
                <span className={`volume-arrow ${expandedVolumes.has(volume.id) ? 'expanded' : ''}`}>
                  ▶
                </span>
                <span>{volume.name}</span>
                <span className="volume-count">
                  [{volume.end - volume.start + 1}]
                </span>
              </div>
              {expandedVolumes.has(volume.id) && (
                <ul className="chapter-list">
                  {getVolumeChapters(volume.id).map(chapter => (
                    <li
                      key={chapter.id}
                      className={`chapter-item ${chapter.id === currentChapterId ? 'active' : ''}`}
                      onClick={() => onSelectChapter(chapter.id)}
                      title={chapter.title}
                    >
                      {chapter.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
