import { Search, PlayCircle } from 'lucide-react';
import { Video } from '../types';
import { useMemo, useState } from 'react';

interface SidebarProps {
  videos: Video[];
  activeVideoId: string | null;
  onSelectVideo: (id: string) => void;
}

export default function Sidebar({ videos, activeVideoId, onSelectVideo }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = useMemo(() => {
    return videos.filter((v) =>
      v.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [videos, searchQuery]);

  const groupedVideos = useMemo(() => {
    const groups: Record<string, Video[]> = {};
    for (const v of filteredVideos) {
      const mod = v.module || 'Other';
      if (!groups[mod]) groups[mod] = [];
      groups[mod].push(v);
    }
    return groups;
  }, [filteredVideos]);

  return (
    <div className="w-full h-full flex flex-col bg-white border-r border-slate-200">
      {/* Search Header */}
      <div className="p-4 border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search videos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Video List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        {Object.keys(groupedVideos).length === 0 ? (
          <div className="text-center py-8 text-sm text-slate-500">
            No videos found.
          </div>
        ) : (
          (Object.entries(groupedVideos) as [string, Video[]][]).map(([moduleName, moduleVideos]) => (
            <div key={moduleName} className="space-y-2">
              <h4 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {moduleName}
              </h4>
              <ul className="space-y-1">
                {moduleVideos.map((video) => {
                  const isActive = video.id === activeVideoId;
                  return (
                    <li key={video.id}>
                      <button
                        onClick={() => onSelectVideo(video.id)}
                        className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150 ${
                          isActive
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <PlayCircle
                          className={`w-5 h-5 mt-0.5 shrink-0 ${
                            isActive ? 'text-indigo-600' : 'text-slate-400'
                          }`}
                        />
                        <span className={`text-sm leading-snug ${isActive ? 'font-medium' : ''}`}>
                          {video.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
