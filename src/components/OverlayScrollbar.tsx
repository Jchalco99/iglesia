import React, { useCallback, useEffect, useRef, useState } from 'react';

interface ThumbMetrics {
  visible: boolean;
  height: number;
  offsetTop: number;
}

export const OverlayScrollbar: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startY: number;
    startScrollTop: number;
    maxScroll: number;
    maxOffset: number;
  }>({
    active: false,
    startY: 0,
    startScrollTop: 0,
    maxScroll: 0,
    maxOffset: 0,
  });

  const [metrics, setMetrics] = useState<ThumbMetrics>({
    visible: false,
    height: 0,
    offsetTop: 0,
  });
  const [isActive, setIsActive] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const measure = useCallback(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    const trackHeight = trackEl.clientHeight;
    const doc = document.documentElement;
    const scrollHeight = doc.scrollHeight;
    const clientHeight = window.innerHeight;
    const maxScroll = scrollHeight - clientHeight;

    if (maxScroll <= 1 || trackHeight <= 0) {
      setMetrics({ visible: false, height: 0, offsetTop: 0 });
      return;
    }

    const thumbHeight = Math.max(36, Math.round((clientHeight / scrollHeight) * trackHeight));
    const maxOffset = Math.max(0, trackHeight - thumbHeight);
    const scrollTop = Math.min(Math.max(window.scrollY, 0), maxScroll);
    const offsetTop = maxScroll > 0 ? (scrollTop / maxScroll) * maxOffset : 0;

    setMetrics({
      visible: true,
      height: thumbHeight,
      offsetTop,
    });
  }, []);

  const scheduleMeasure = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      measure();
    });
  }, [measure]);

  const bumpActivity = useCallback(() => {
    setIsActive(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setIsActive(false);
    }, 900);
  }, []);

  useEffect(() => {
    measure();

    const onScroll = () => {
      scheduleMeasure();
      bumpActivity();
    };

    const onResize = () => {
      scheduleMeasure();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        scheduleMeasure();
      });
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      document.body.style.userSelect = '';
    };
  }, [bumpActivity, measure, scheduleMeasure]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const trackEl = trackRef.current;
    if (!trackEl) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);

    const doc = document.documentElement;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const maxOffset = Math.max(0, trackEl.clientHeight - metrics.height);

    dragStateRef.current = {
      active: true,
      startY: event.clientY,
      startScrollTop: window.scrollY,
      maxScroll,
      maxOffset,
    };

    document.body.style.userSelect = 'none';
    setIsDragging(true);
    setIsActive(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.maxOffset <= 0) return;

    const deltaY = event.clientY - drag.startY;
    const targetTop = drag.startScrollTop + (deltaY * drag.maxScroll) / drag.maxOffset;
    window.scrollTo({
      top: Math.min(Math.max(targetTop, 0), drag.maxScroll),
      behavior: 'instant',
    });
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    document.body.style.userSelect = '';
    setIsDragging(false);
    bumpActivity();
  };

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-2 right-1 bottom-2 z-50 hidden w-3.5 md:block"
    >
      {metrics.visible && (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          style={{
            height: `${metrics.height}px`,
            transform: `translate3d(0, ${metrics.offsetTop}px, 0)`,
          }}
          className={`pointer-events-auto ml-auto cursor-grab active:cursor-grabbing rounded-full bg-[#0A2540]/45 hover:w-2 hover:bg-[#0A2540]/70 transition-[width,background-color,opacity] duration-150 ${
            isDragging
              ? 'w-2 bg-[#0A2540]/75 opacity-100'
              : isActive
                ? 'w-1.5 opacity-95'
                : 'w-1.5 opacity-50 hover:opacity-100'
          }`}
        />
      )}
    </div>
  );
};
