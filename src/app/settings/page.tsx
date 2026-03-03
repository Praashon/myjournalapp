"use client";

import { useStore } from '@/store/useStore';
import { getStorage } from '@/lib/storage';
import { AppShell } from '@/components/layout/AppShell';
import { CosmicBackground } from '@/components/3d/CosmicBackground';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Download, Trash2, KeyRound } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { storageMode, aiApiKey, setAiApiKey, reset } = useStore();

  const handleExport = async () => {
    try {
      const entries = await getStorage().getEntries(10000, 0);
      const dataStr = JSON.stringify(entries, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = `writon-export-${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      toast.success('Successfully exported your journal entries');
    } catch (err) {
      toast.error('Failed to export data');
    }
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset your local preferences? This will NOT delete your entries, but it will clear your API keys and storage choice.")) {
      reset();
      window.location.href = '/';
    }
  };

  return (
    <>
      <CosmicBackground />
      <AppShell>
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-2xl mx-auto">
          <header className="mb-12">
            <h1 className="text-4xl font-light tracking-tight text-foreground mb-2">
              Settings
            </h1>
            <p className="text-muted-foreground font-light">
              Manage your keys, data, and storage preferences.
            </p>
          </header>

          <div className="space-y-6">
            <Card className="bg-white/5 border-white/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-light">AI Configuration</CardTitle>
                <CardDescription>
                  Your Google Gemini API key is stored locally on this device. WritOn does not proxy your requests.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiKey">Google Gemini API Key</Label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="apiKey"
                      type="password"
                      value={aiApiKey || ''}
                      onChange={(e) => setAiApiKey(e.target.value)}
                      placeholder="AIza..."
                      className="pl-9 bg-black/20"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-light">Storage Mode</CardTitle>
                <CardDescription>
                  Current Mode: <span className="text-primary font-medium capitalize">{storageMode || 'Not selected'}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <Button variant="outline" onClick={handleReset} className="w-full">
                   Change Storage Method (Resets App Config)
                 </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-light">Data Management</CardTitle>
                <CardDescription>
                  Export all your journal entries as a JSON file for safekeeping.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex gap-4 flex-col sm:flex-row">
                <Button onClick={handleExport} className="w-full sm:w-auto">
                  <Download className="w-4 h-4 mr-2" /> Export JSON
                </Button>
                <Button variant="destructive" className="w-full sm:w-auto" onClick={() => alert("To delete entries locally, clear browser data. To delete on cloud, use Supabase dashboard.")}>
                  <Trash2 className="w-4 h-4 mr-2" /> Delete All Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppShell>
    </>
  );
}
