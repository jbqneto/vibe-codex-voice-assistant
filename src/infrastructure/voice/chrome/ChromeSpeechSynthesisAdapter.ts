import type { TextToSpeechAdapter } from '../../../core/voice/contracts/TextToSpeechAdapter';

export class ChromeSpeechSynthesisAdapter implements TextToSpeechAdapter {
  async speak(text: string): Promise<void> {
    void text;
    throw new Error('ChromeSpeechSynthesisAdapter is not implemented yet.');
  }

  async stop(): Promise<void> {
    throw new Error('ChromeSpeechSynthesisAdapter is not implemented yet.');
  }
}
