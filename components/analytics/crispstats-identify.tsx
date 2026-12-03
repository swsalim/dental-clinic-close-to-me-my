'use client';

import { useEffect } from 'react';

export function CrispStatsIdentify({ userId }: { userId: string }) {
  useEffect(() => {
    let stopped = false;
    const tick = window.setInterval(() => {
      if (stopped || !window.crispstats?.identify) return;
      window.crispstats.identify(userId);
      window.clearInterval(tick);
    }, 200);
    const stop = window.setTimeout(() => window.clearInterval(tick), 8000);
    return () => {
      stopped = true;
      window.clearInterval(tick);
      window.clearTimeout(stop);
    };
  }, [userId]);

  return null;
}
