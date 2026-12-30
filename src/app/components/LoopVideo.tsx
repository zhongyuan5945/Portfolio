import { useEffect, useRef, useState } from 'react';
import type { ProjectVideoCover } from '../data/projects';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n/translations';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function LoopVideo({ video, title, className = '', interactive = false }: {
  video: ProjectVideoCover;
  title: string;
  className?: string;
  interactive?: boolean;
}) {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const visibleRef = useRef(false);
  const [attached, setAttached] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const update = (inView: boolean) => {
      visibleRef.current = inView;
      setVisible(inView);
      if (inView) setAttached(true);
      else videoRef.current?.pause();
    };
    if (!('IntersectionObserver' in window)) { update(true); return; }
    const observer = new IntersectionObserver(([entry]) => update(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !attached || failed) return;
    let disposed = false;
    const updatePlayback = () => {
      if (!visible || document.hidden) { element.pause(); return; }
      element.muted = true;
      element.play().then(() => {
        if (!disposed) setBlocked(false);
      }).catch((error: DOMException) => {
        if (!disposed && visibleRef.current && error.name !== 'AbortError') setBlocked(true);
      });
    };
    updatePlayback();
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      disposed = true;
      element.pause();
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, [attached, visible, failed, video.src]);

  useEffect(() => {
    const element = videoRef.current;
    return () => {
      if (!element) return;
      element.pause();
      element.removeAttribute('src');
      element.load();
    };
  }, [video.src]);

  return (
    <div ref={containerRef} className={`relative ${className}`} style={{ aspectRatio: `${video.width} / ${video.height}` }}>
      <ImageWithFallback src={video.poster} alt="" width={video.width} height={video.height}
        className="block h-full w-full object-contain" loading="lazy" decoding="async" />
      <video
        ref={videoRef}
        data-loop-video={video.src}
        src={attached && !failed ? video.src : undefined}
        poster={video.poster}
        width={video.width}
        height={video.height}
        autoPlay loop muted playsInline preload="none"
        aria-label={title}
        className={`absolute inset-0 h-full w-full object-contain ${playing && !failed ? 'opacity-100' : 'opacity-0'}`}
        onPlay={() => { if (!visibleRef.current || document.hidden) videoRef.current?.pause(); }}
        onPlaying={() => { setPlaying(true); setBlocked(false); }}
        onError={() => { setFailed(true); setPlaying(false); }}
      />
      {interactive && blocked && !failed && (
        <button type="button" className="absolute inset-0 flex items-center justify-center cursor-pointer"
          onClick={() => { videoRef.current?.play().catch(() => setBlocked(true)); }}>
          <span className="bg-white/90 px-4 py-3 text-sm text-black">{t('portfolio.playVideo', language)}</span>
        </button>
      )}
      {interactive && failed && (
        <p role="status" className="absolute inset-x-0 bottom-0 bg-white/90 p-4 text-sm text-black">
          {t('portfolio.videoUnavailable', language)}{' '}
          <a href={video.src} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {t('portfolio.viewSource', language)}
          </a>
        </p>
      )}
    </div>
  );
}
