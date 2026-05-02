import { useEffect, useState, useMemo } from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { Video, CategorySlug, CATEGORY_MAP } from '../types';
import Sidebar from '../components/Sidebar';
import VideoPlayer from '../components/VideoPlayer';

export default function Category() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const slug = id as CategorySlug;
  const categoryName = CATEGORY_MAP[slug];

  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Fetch data
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const res = await fetch('/data/videos.json');
        const data: Video[] = await res.json();
        const filtered = data.filter((v) => v.category === categoryName);
        setVideos(filtered);
        if (filtered.length > 0) {
          setActiveVideoId(filtered[0].id);
        }
      } catch (err) {
        console.error('Failed to fetch videos:', err);
      } finally {
        setLoading(false);
      }
    };
    if (categoryName) {
      fetchVideos();
    }
  }, [categoryName]);

  const activeVideo = useMemo(
    () => videos.find((v) => v.id === activeVideoId),
    [videos, activeVideoId]
  );

  const activeIndex = useMemo(
    () => videos.findIndex((v) => v.id === activeVideoId),
    [videos, activeVideoId]
  );

  const hasNext = activeIndex >= 0 && activeIndex < videos.length - 1;
  const hasPrev = activeIndex > 0;

  const navigateVideo = (direction: 'prev' | 'next') => {
    if (direction === 'next' && hasNext) setActiveVideoId(videos[activeIndex + 1].id);
    if (direction === 'prev' && hasPrev) setActiveVideoId(videos[activeIndex - 1].id);
  };

  if (!categoryName) {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[500px]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-8 bg-indigo-200 rounded-full mb-4"></div>
          <div className="text-slate-500 font-medium">Loading videos...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-4rem)] overflow-hidden relative">
      {/* Mobile Header / Menu Toggle */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shrink-0 z-20">
        <h2 className="font-semibold text-slate-800">{categoryName}</h2>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 -mr-2 text-slate-500 hover:text-slate-800"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`absolute inset-0 top-[53px] md:top-0 z-40 bg-white md:static md:w-80 lg:w-96 md:shrink-0 transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <Sidebar

          videos={videos}
          activeVideoId={activeVideoId}
          onSelectVideo={(vid) => {
             setActiveVideoId(vid);
             setMobileMenuOpen(false);
          }}
        />
      </aside>

      {/* Main Content Info */}
      <section className="flex-1 bg-[#f8fafc] overflow-y-auto custom-scrollbar relative">
        {mobileMenuOpen && (
           <div 
             className="absolute inset-0 z-30 bg-black/20 md:hidden" 
             onClick={() => setMobileMenuOpen(false)} 
           />
        )}
        
        <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8">
          <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
             <button onClick={() => navigate('/')} className="hover:text-indigo-600 transition-colors">Home</button>
             <span>/</span>
             <span className="text-slate-800 font-medium">{categoryName}</span>
          </div>

          <VideoPlayer url={activeVideo?.videoUrl || ''} />

          {activeVideo && (
            <div className="mt-8 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full mb-4">
                    {activeVideo.module}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                    {activeVideo.title}
                  </h1>
                  <p className="text-slate-600 leading-relaxed max-w-3xl whitespace-pre-wrap">
                    {activeVideo.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => navigateVideo('prev')}
                    disabled={!hasPrev}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Prev
                  </button>
                  <button
                    onClick={() => navigateVideo('next')}
                    disabled={!hasNext}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
