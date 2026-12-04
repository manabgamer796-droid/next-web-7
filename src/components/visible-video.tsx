import { useEffect, useRef, useState } from "react";

export function VisibleVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!active || !video || !inView.current || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.load();
    void video.play().catch(() => {});
  }, [active]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !motion.matches && !document.hidden) {
        setActive(true);
        void video.play().catch(() => {});
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      inView.current = visible;
      update();
    }, { threshold: 0.25 });
    observer.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      video.pause();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  if (failed) return <img src={poster} alt={alt} className="service-film" loading="lazy" />;
  return <video ref={ref} src={active ? src : undefined} poster={poster} muted loop playsInline preload="none" className="service-film" aria-label={alt} onError={() => setFailed(true)} onLoadedData={() => { if (inView.current && !document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) void ref.current?.play().catch(() => {}); }} />;
}