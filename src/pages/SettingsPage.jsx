import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import GlassCard from '../components/glass/GlassCard';
import GlassButton from '../components/glass/GlassButton';
import GlassInput from '../components/glass/GlassInput';
import { useToast } from '../components/ToastProvider';
import { fetchSettings, saveSettings } from '../utils/api';

export default function SettingsPage() {
  const { addToast } = useToast();
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings()
      .then(setSettings)
      .catch((err) => addToast({ title: 'Error', message: err.message, type: 'error' }));
  }, [addToast]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await saveSettings(settings);
      setSettings(updated);
      addToast({ title: 'Settings Saved', message: 'Verification thresholds updated.', type: 'success' });
    } catch (err) {
      addToast({ title: 'Save failed', message: err.message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (!settings) {
    return (
      <DashboardLayout>
        <GlassCard className="h-64 animate-pulse" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <div>
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#38DDF5]">
            Engine Configuration
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7FF] mt-1">
            Verification Settings
          </h1>
          <p className="text-sm text-[#AAB5CC] mt-1">
            Configure forensic sensitivity thresholds and external evidence retrieval parameters.
          </p>
        </div>

        <form onSubmit={handleSave}>
          <GlassCard className="space-y-5">
            <GlassInput
              label="Active Multimodal Model Profile"
              value={settings.modelProfile}
              onChange={(e) => setSettings({ ...settings, modelProfile: e.target.value })}
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <GlassInput
                label="Minimum Verdict Confidence (%)"
                type="number"
                min={30}
                max={99}
                value={settings.confidenceThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, confidenceThreshold: Number(e.target.value) })
                }
              />
              <GlassInput
                label="Max External Evidence Sources"
                type="number"
                min={1}
                max={15}
                value={settings.maxEvidenceSources}
                onChange={(e) =>
                  setSettings({ ...settings, maxEvidenceSources: Number(e.target.value) })
                }
              />
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.1] cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-[#F5F7FF]">Enable Live Web & OSINT Search</p>
                  <p className="text-xs text-[#77849E]">Query external knowledge graphs during verification</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.enableLiveWebSearch}
                  onChange={(e) =>
                    setSettings({ ...settings, enableLiveWebSearch: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#4DA3FF]"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.1] cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-[#F5F7FF]">Auto-Flag AI-Generated Signatures</p>
                  <p className="text-xs text-[#77849E]">Classify generative diffusion metadata as FALSE</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoFlagAiGenerated}
                  onChange={(e) =>
                    setSettings({ ...settings, autoFlagAiGenerated: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#4DA3FF]"
                />
              </label>
            </div>

            <div className="pt-2 flex justify-end">
              <GlassButton type="submit" disabled={saving}>
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>{saving ? 'Saving…' : 'Save Configuration'}</span>
              </GlassButton>
            </div>
          </GlassCard>
        </form>
      </div>
    </DashboardLayout>
  );
}
