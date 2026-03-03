"use client";

import { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { useRouter } from 'next/navigation';
import StarterKit from '@tiptap/starter-kit';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Placeholder from '@tiptap/extension-placeholder';
import { getStorage } from '@/lib/storage';
import { Entry, Mood } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Save, Mic, ChevronLeft, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { InsightsModal } from '@/components/editor/InsightsModal';

const MOODS: Mood[] = ['Amazing', 'Good', 'Neutral', 'Tough', 'Awful'];

export function WritOnEditor({ initialEntry }: { initialEntry?: Entry }) {
  const router = useRouter();
  const [entryId] = useState(
    initialEntry?.id ?? crypto.randomUUID()
  );
  const [mood, setMood] = useState<Mood>(initialEntry?.mood ?? 'Neutral');
  const [moodReason, setMoodReason] = useState(initialEntry?.mood_reason ?? '');
  const [isSaving, setIsSaving] = useState(false);
  const [isInsightsOpen, setIsInsightsOpen] = useState(false);
  const [currentEntry, setCurrentEntry] = useState<Entry | null>(null);
  const [saveTimer, setSaveTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  const dayEditor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder: 'What happened today?' })],
    content: initialEntry?.day_in_life ?? '',
    onUpdate: () => triggerAutoSave(),
    immediatelyRender: false,
  });

  const workEditor = useEditor({
    extensions: [StarterKit, TaskList, TaskItem.configure({ nested: true }), Placeholder.configure({ placeholder: '- [ ] Task 1' })],
    content: initialEntry?.work_tasks ?? '',
    onUpdate: () => triggerAutoSave(),
    immediatelyRender: false,
  });

  const reflectionsEditor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder: 'What are you reflecting on?' })],
    content: initialEntry?.reflections ?? '',
    onUpdate: () => triggerAutoSave(),
    immediatelyRender: false,
  });

  const stuckEditor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder: 'Any moments where you felt stuck?' })],
    content: initialEntry?.stuck_moments ?? '',
    onUpdate: () => triggerAutoSave(),
    immediatelyRender: false,
  });

  const triggerAutoSave = () => {
    if (saveTimer) clearTimeout(saveTimer);
    const timer = setTimeout(() => saveEntry(false), 2000);
    setSaveTimer(timer);
  };

  const buildEntry = (): Entry => ({
    id: entryId,
    date: initialEntry?.date ?? new Date().toISOString(),
    mood,
    mood_reason: moodReason,
    day_in_life: dayEditor?.getHTML() ?? '',
    work_tasks: workEditor?.getHTML() ?? '',
    reflections: reflectionsEditor?.getHTML() ?? '',
    stuck_moments: stuckEditor?.getHTML() ?? '',
    tags: [],
    created_at: initialEntry?.created_at ?? new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  const saveEntry = async (showToast = true) => {
    setIsSaving(true);
    try {
      const entry = buildEntry();
      await getStorage().saveEntry(entry);
      setCurrentEntry(entry);
      if (showToast) toast.success('Entry saved');
    } catch {
      toast.error('Failed to save entry');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAnalyze = async () => {
    const entry = buildEntry();
    await saveEntry(false);
    setCurrentEntry(entry);
    setIsInsightsOpen(true);
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="text-muted-foreground">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back
        </Button>
        <div className="flex gap-2">
          <Button onClick={handleAnalyze} variant="outline" size="sm" className="gap-2 border-primary/30 hover:border-primary">
            <Sparkles className="w-4 h-4 text-primary" /> Ask WritOn
          </Button>
          <Button onClick={() => saveEntry()} disabled={isSaving} size="sm" className="gap-2">
            <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>

      {/* Mood */}
      <div className="mb-8 p-4 rounded-xl bg-white/5 border border-white/5">
        <p className="text-sm text-muted-foreground mb-3">How are you feeling?</p>
        <div className="flex gap-2 flex-wrap mb-3">
          {MOODS.map((m) => (
            <button
              key={m}
              onClick={() => { setMood(m); triggerAutoSave(); }}
              className={`px-3 py-1.5 rounded-full text-sm transition-all ${mood === m ? 'bg-primary text-primary-foreground' : 'bg-white/5 text-muted-foreground hover:bg-white/10'}`}
            >
              {m}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Why? (optional)"
          value={moodReason}
          onChange={(e) => { setMoodReason(e.target.value); triggerAutoSave(); }}
          className="w-full bg-transparent text-sm text-muted-foreground placeholder:text-muted-foreground/50 border-none outline-none"
        />
      </div>

      {/* Editor Sections */}
      <div className="space-y-4">
        <Section title="Day in the Life" editor={dayEditor} />
        <Section title="Work & Tasks" editor={workEditor} />
        <Section title="Reflections & Mistakes" editor={reflectionsEditor} />
        <Section title="Moments I Felt Stuck" editor={stuckEditor} />
      </div>

      {currentEntry && (
        <InsightsModal
          isOpen={isInsightsOpen}
          onClose={() => setIsInsightsOpen(false)}
          entry={currentEntry}
        />
      )}
    </div>
  );
}

function Section({ title, editor }: { title: string; editor: ReturnType<typeof useEditor> }) {
  const { isListening, startListening, stopListening } = useSpeechRecognition({
    onResult: (text: string) => editor?.commands.insertContent(text),
  });

  return (
    <Card className="bg-white/5 border-white/5 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <h3 className="text-sm font-medium text-muted-foreground tracking-wide uppercase">{title}</h3>
        <button
          onClick={isListening ? stopListening : startListening}
          className={`p-1.5 rounded-lg transition-colors ${isListening ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}
          title={isListening ? 'Stop dictation' : 'Start voice dictation'}
        >
          <Mic className="w-4 h-4" />
        </button>
      </div>
      <EditorContent
        editor={editor}
        className="prose prose-invert max-w-none px-4 py-3 min-h-[120px] text-sm focus-within:outline-none"
      />
    </Card>
  );
}
