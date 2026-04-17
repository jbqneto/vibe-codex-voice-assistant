import type { SpeechToTextAdapter } from '../../../core/voice/contracts/SpeechToTextAdapter';

export class ChromeSpeechRecognitionAdapter implements SpeechToTextAdapter {
  async start(): Promise<void> {
    throw new Error('ChromeSpeechRecognitionAdapter is not implemented yet.');
  }

  async stop(): Promise<void> {
    throw new Error('ChromeSpeechRecognitionAdapter is not implemented yet.');
  }

  onFinalTranscript(callback: (text: string) => void): void {
    void callback;
    throw new Error('ChromeSpeechRecognitionAdapter is not implemented yet.');
  }

  onError(callback: (error: Error) => void): void {
    void callback;
    throw new Error('ChromeSpeechRecognitionAdapter is not implemented yet.');
  }
}
