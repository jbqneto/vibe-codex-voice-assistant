export interface SpeechToTextAdapter {
  start(): Promise<void>;
  stop(): Promise<void>;
  onFinalTranscript(callback: (text: string) => void): void;
  onError(callback: (error: Error) => void): void;
}
