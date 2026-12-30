import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n/translations';
import '../../styles/instagram.css';

declare global {
  interface Window { instgrm?: { Embeds: { process: () => void } } }
}

let scriptPromise: Promise<void> | undefined;
let processFrame: number | undefined;

function loadInstagramScript(): Promise<void> {
  if (window.instgrm?.Embeds) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://www.instagram.com/embed.js"]');
    const script = existing ?? document.createElement('script');
    const finish = (error?: Error) => {
      clearTimeout(timeout);
      script.removeEventListener('load', onLoad);
      script.removeEventListener('error', onError);
      if (error) reject(error);
      else resolve();
    };
    const onLoad = () => finish(window.instgrm?.Embeds ? undefined : new Error('Instagram embed API unavailable'));
    const onError = () => finish(new Error('Instagram embed script unavailable'));
    const timeout = window.setTimeout(() => finish(new Error('Instagram embed script timed out')), 15000);
    script.addEventListener('load', onLoad);
    script.addEventListener('error', onError);
    if (!existing) {
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return scriptPromise;
}

function processInstagramPosts() {
  if (processFrame !== undefined) return;
  processFrame = window.requestAnimationFrame(() => {
    processFrame = undefined;
    window.instgrm?.Embeds.process();
  });
}

function InstagramPost({ url, index }: { url: string; index: number }) {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState<'waiting' | 'loading' | 'ready' | 'failed'>('waiting');

  useEffect(() => {
    if (!containerRef.current) return;
    if (!('IntersectionObserver' in window)) { setActive(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setActive(true); observer.disconnect(); }
    }, { rootMargin: '300px' });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!active || !host) return;
    let disposed = false;
    let iframe: HTMLIFrameElement | null = null;
    setStatus('loading');
    // Instagram owns this empty host; React never reconciles the injected DOM.
    const blockquote = document.createElement('blockquote');
    blockquote.className = 'instagram-media';
    blockquote.setAttribute('data-instgrm-permalink', url);
    blockquote.setAttribute('data-instgrm-version', '14');
    host.replaceChildren(blockquote);
    const ready = () => { if (!disposed) setStatus('ready'); };
    const observer = new MutationObserver(() => {
      const current = host.querySelector('iframe');
      if (!current || current === iframe) return;
      iframe = current;
      iframe.title = `Instagram ${index + 1}`;
      iframe.loading = 'lazy';
      iframe.addEventListener('load', ready, { once: true });
    });
    observer.observe(host, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => { if (!disposed) setStatus((current) => current === 'ready' ? current : 'failed'); }, 20000);
    loadInstagramScript().then(() => {
      if (!disposed) processInstagramPosts();
    }).catch(() => { if (!disposed) setStatus('failed'); });
    return () => {
      disposed = true;
      clearTimeout(timeout);
      observer.disconnect();
      iframe?.removeEventListener('load', ready);
      host.replaceChildren();
    };
  }, [active, url, index]);

  return (
    <article ref={containerRef} className="instagram-post" data-instagram-post={url} aria-busy={status === 'loading'}>
      <div ref={hostRef} className={`instagram-embed-host${status === 'failed' ? ' hidden' : ''}`} />
      {status === 'failed' && <p role="status" className="text-sm text-black/60 mb-2">{t('work.instagramUnavailable', language)}</p>}
      <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-black/60 hover:text-black underline underline-offset-4">
        {t('work.openInstagramPost', language)} {index + 1}
      </a>
    </article>
  );
}

export function InstagramPosts({ posts }: { posts: string[] }) {
  const { language } = useLanguage();
  return (
    <section className="px-8 md:px-12 pb-24 md:pb-32" aria-labelledby="instagram-posts-title">
      <div className="max-w-[1600px] mx-auto">
        <h2 id="instagram-posts-title" className="text-2xl md:text-3xl tracking-tight mb-8">{t('work.instagramPosts', language)}</h2>
        <div className="instagram-posts-grid">
          {posts.map((url, index) => <InstagramPost key={url} url={url} index={index} />)}
        </div>
      </div>
    </section>
  );
}
