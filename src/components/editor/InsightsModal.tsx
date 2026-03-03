"use client";

import { useEffect, useRef, useState } from 'react';
import { Entry } from '@/lib/types';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';

export function InsightsModal({ isOpen, onClose, entry }: { isOpen: boolean; onClose: () => void; entry: Entry }) {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (isOpen && !hasFetched.current) {
      hasFetched.current = true;
      setContent('');
      setError(null);
      analyzeEntry();
    }
    
    if (!isOpen) {
      hasFetched.current = false;
    }
  }, [isOpen]);

  const analyzeEntry = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ entry }),
      });

      if (!response.ok) {
        throw new Error(await response.text() || 'Failed to analyze entry');
      }

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        // toTextStreamResponse returns raw plain text chunks
        const chunk = decoder.decode(value, { stream: true });
        setContent((prev) => prev + chunk);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[700px] h-[80vh] flex flex-col bg-card border-white/10 backdrop-blur-2xl">
        <DialogHeader className="flex-none pb-4 border-b border-white/5">
          <DialogTitle className="flex items-center gap-2 text-2xl font-light">
            <Sparkles className="w-6 h-6 text-yellow-500" /> AI Insights
          </DialogTitle>
          <DialogDescription>
            Deep reflection and counter-questions based on your entry today.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto pt-6 px-2 prose prose-invert max-w-none 
          prose-h1:text-xl prose-h1:font-medium prose-h1:tracking-wide prose-h1:text-primary 
          prose-p:leading-relaxed prose-p:text-muted-foreground
          prose-li:text-muted-foreground prose-strong:text-white/90">
          
          {isLoading && !content && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground space-y-4">
              <div className="relative">
                <BrainCircuit className="w-12 h-12 animate-pulse text-primary/50" />
                <Loader2 className="w-12 h-12 animate-spin absolute inset-0 text-primary" />
              </div>
              <p className="animate-pulse">WritOn is analyzing your thoughts...</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive">
              {error}
            </div>
          )}

          {content && (
             <div dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br/>').replace(/# (.*?)(<br\/>|$)/g, '<h1>$1</h1>') }} />
          )}
        </div>
        
        <div className="flex-none pt-4 border-t border-white/5 flex justify-end">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
