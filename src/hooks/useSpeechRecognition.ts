import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    SpeechRecognition: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    webkitSpeechRecognition: any;
  }
}

interface UseSpeechRecognitionOptions {
  onResult?: (text: string) => void;
}

export function useSpeechRecognition({ onResult }: UseSpeechRecognitionOptions = {}) {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) return;

    const sr = new SpeechRecognitionAPI();
    sr.continuous = true;
    sr.interimResults = false;
    sr.lang = 'en-US';

    sr.onresult = (event: any) => {
      let text = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      onResult?.(text);
    };

    sr.onerror = (event: any) => {
      if (event.error === 'network') {
        toast.error('Speech recognition network error. Check your connection or browser settings.');
      } else if (event.error === 'not-allowed') {
        toast.error('Microphone access denied. Please allow microphone permissions.');
      } else {
        toast.error(`Speech recognition failed: ${event.error}`);
      }
      setIsListening(false);
    };

    sr.onend = () => setIsListening(false);

    setRecognition(sr);
  // onResult is intentionally excluded - we only want to init on mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startListening = useCallback(() => {
    if (!recognition) {
      toast.error('Speech recognition is not supported in this browser.');
      return;
    }
    recognition.start();
    setIsListening(true);
  }, [recognition]);

  const stopListening = useCallback(() => {
    recognition?.stop();
    setIsListening(false);
  }, [recognition]);

  return { isListening, startListening, stopListening, hasBrowserSupport: !!recognition };
}
