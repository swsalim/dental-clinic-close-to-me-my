declare global {
  interface Window {
    seline: {
      track: (eventName: string, properties?: Record<string, unknown>) => void;
    };
    crispstats?: {
      id?: () => Promise<string | undefined>;
      identify?: (userId: string) => void;
    };
  }
}

export const selineTrack = (eventName: string, properties?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.seline) {
    return window.seline.track(eventName, properties);
  }
};
