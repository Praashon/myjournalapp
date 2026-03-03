"use client";

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { StorageMode } from '@/lib/types';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HardDrive, Cloud, KeyRound, ArrowRight } from 'lucide-react';

export function StorageChoiceModal() {
  const { storageMode, setStorageMode, setSupabaseCredentials, setAiApiKey } = useStore();
  const [step, setStep] = useState<'MODE' | 'CLOUD_SETUP' | 'AI_SETUP'>('MODE');
  const [selectedMode, setSelectedMode] = useState<StorageMode>(null);
  
  const [supabaseUrl, setLocalSupabaseUrl] = useState('');
  const [supabaseKey, setLocalSupabaseKey] = useState('');
  const [aiApiKey, setLocalAiApiKey] = useState('');

  // Only show if no storage mode is selected yet
  if (storageMode !== null) return null;

  const handleSelectMode = (mode: StorageMode) => {
    setSelectedMode(mode);
    if (mode === 'local') {
      setStep('AI_SETUP');
    } else {
      setStep('CLOUD_SETUP');
    }
  };

  const handleCloudSetup = () => {
    if (supabaseUrl && supabaseKey) {
      setSupabaseCredentials(supabaseUrl, supabaseKey);
      setStep('AI_SETUP');
    }
  };

  const handleFinish = () => {
    if (aiApiKey) {
      setAiApiKey(aiApiKey);
    }
    setStorageMode(selectedMode!);
  };

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[550px] bg-card border-white/10 backdrop-blur-xl">
        {step === 'MODE' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-light tracking-tight text-center mb-2">Welcome to WritOn</DialogTitle>
              <DialogDescription className="text-center text-muted-foreground">
                How would you like to store your private journal entries?
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 md:grid-cols-2">
              <Card 
                className="cursor-pointer group hover:border-primary/50 transition-colors bg-card/50"
                onClick={() => handleSelectMode('local')}
              >
                <CardHeader>
                  <HardDrive className="w-8 h-8 mb-4 text-primary group-hover:scale-110 transition-transform" />
                  <CardTitle className="text-lg">Local Only</CardTitle>
                  <CardDescription>
                    Fully offline. Data never leaves this device. Max privacy.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card 
                className="cursor-pointer group hover:border-primary/50 transition-colors bg-card/50"
                onClick={() => handleSelectMode('cloud')}
              >
                <CardHeader>
                  <Cloud className="w-8 h-8 mb-4 text-primary group-hover:scale-110 transition-transform" />
                  <CardTitle className="text-lg">Cloud Sync</CardTitle>
                  <CardDescription>
                    Requires free Supabase account. Syncs securely across your devices.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </>
        )}

        {step === 'CLOUD_SETUP' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl font-light">Supabase Cloud Setup</DialogTitle>
              <DialogDescription>
                Create a free project at <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-primary hover:underline">supabase.com</a> and enter your project URL and public Anon key below.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label htmlFor="url">Project URL</Label>
                <Input 
                  id="url" 
                  value={supabaseUrl} 
                  onChange={(e) => setLocalSupabaseUrl(e.target.value)} 
                  placeholder="https://xyzcompany.supabase.co" 
                  className="bg-black/20"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="key">Project API Key (anon public)</Label>
                <Input 
                  id="key" 
                  type="password"
                  value={supabaseKey} 
                  onChange={(e) => setLocalSupabaseKey(e.target.value)} 
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5c..." 
                  className="bg-black/20"
                />
              </div>
              <Button onClick={handleCloudSetup} disabled={!supabaseUrl || !supabaseKey} className="w-full">
                Continue to AI Setup <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </>
        )}

        {step === 'AI_SETUP' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl font-light">AI Insights Setup</DialogTitle>
              <DialogDescription>
                WritOn uses Google Gemini Pro to provide deep, reflective insights on your entries. You can skip this and add it later in settings.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label htmlFor="ai">Google Gemini API Key (Optional)</Label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="ai" 
                    type="password"
                    value={aiApiKey} 
                    onChange={(e) => setLocalAiApiKey(e.target.value)} 
                    placeholder="AIza..." 
                    className="pl-9 bg-black/20"
                  />
                </div>
              </div>
              <Button onClick={handleFinish} className="w-full">
                {aiApiKey ? 'Complete Setup' : 'Skip & Finish'}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
