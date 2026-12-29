export {};
declare global {
  interface Window {
    medocut?: {
      getPathForFile: (file: File) => string;
      exportTimeline: (project: {
        aspect: string;
        videoClips: Array<{ path: string; kind: 'video'|'image'; length: number }>;
        audioClips: Array<{ path: string; start: number; length: number; volume: number }>;
      }) => Promise<{ cancelled: boolean; filePath?: string }>;
    };
  }
}
