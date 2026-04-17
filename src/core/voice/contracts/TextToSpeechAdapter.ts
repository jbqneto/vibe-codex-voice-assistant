export interface TextToSpeechAdapter {
  speak(text: string): Promise<void>;
  stop(): Promise<void>;
}
