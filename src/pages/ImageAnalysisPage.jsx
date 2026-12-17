import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Eraser, Sparkles, ArrowRight } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import GlassCard from '../components/glass/GlassCard';
import GlassButton from '../components/glass/GlassButton';
import { GlassInput, GlassTextarea } from '../components/glass/GlassInput';
import UploadDropzone from '../components/glass/UploadDropzone';
import AnalysisTimeline from '../components/glass/AnalysisTimeline';
import { useToast } from '../components/ToastProvider';
import { fetchJobStatus, uploadAnalysisWithProgress } from '../utils/api';

const MAX_CAPTION_CHARS = 500;

export default function ImageAnalysisPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [claimedLocation, setClaimedLocation] = useState('');
  const [claimedDate, setClaimedDate] = useState('');

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [jobState, setJobState] = useState(null);
  const pollRef = useRef(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [previewUrl]);

  const handleFileSelect = (selected) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setJobState(null);
  };

  const handleRemoveFile = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl('');
    setUploadProgress(0);
    setJobState(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      addToast({
        title: 'Image required',
        message: 'Please upload an image before starting verification.',
        type: 'error',
      });
      return;
    }

    const formData = new FormData();
    formData.append('image', file);
    formData.append('caption', caption.trim());
    formData.append('claimedLocation', claimedLocation.trim());
    formData.append('claimedDate', claimedDate);

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const { jobId, analysisId } = await uploadAnalysisWithProgress(formData, (pct) => {
        setUploadProgress(pct);
      });
      setIsUploading(false);
      setJobState({
        jobId,
        analysisId,
        stage: 1,
        status: 'processing',
        logs: [],
      });

      // Poll actual backend job status
      pollRef.current = setInterval(async () => {
        try {
          const status = await fetchJobStatus(jobId);
          setJobState(status);
          if (status.status === 'completed') {
            clearInterval(pollRef.current);
            pollRef.current = null;
            addToast({
              title: 'Verification Complete',
              message: `Report ${analysisId} is ready for inspection.`,
              type: 'success',
            });
          } else if (status.status === 'failed') {
            clearInterval(pollRef.current);
            pollRef.current = null;
            addToast({
              title: 'Verification Failed',
              message: status.error || 'An error occurred during forensic analysis.',
              type: 'error',
            });
          }
        } catch {
          // keep polling briefly on transient hiccup
        }
      }, 450);
    } catch (err) {
      setIsUploading(false);
      addToast({
        title: 'Upload failed',
        message: err.message,
        type: 'error',
      });
    }
  };

  const isProcessing = isUploading || (jobState && jobState.status === 'processing');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#38DDF5]">
            Multimodal Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F7FF] mt-1">
            Image & Claim Verification
          </h1>
          <p className="text-sm text-[#AAB5CC] mt-1">
            Submit an image and its accompanying social media claim to run EXIF forensics, visual screening, and evidence retrieval.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Submission Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
            <GlassCard>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#AAB5CC] mb-3">
                1. Evidence Image
              </h2>
              <UploadDropzone
                file={file}
                previewUrl={previewUrl}
                uploadProgress={uploadProgress}
                isUploading={isUploading}
                onFileSelect={handleFileSelect}
                onRemove={handleRemoveFile}
              />
            </GlassCard>

            <GlassCard className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#AAB5CC]">
                2. Associated Claim & Context
              </h2>

              <GlassTextarea
                label="Submitted Caption / Claim"
                rows={4}
                maxLength={MAX_CAPTION_CHARS}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Paste the caption, headline, or social media post accompanying this image..."
                hint={`${caption.length} / ${MAX_CAPTION_CHARS} characters`}
                rightAction={
                  caption.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCaption('')}
                      className="inline-flex items-center gap-1 text-xs text-[#AAB5CC] hover:text-[#F5F7FF] transition-colors"
                    >
                      <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )
                }
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <GlassInput
                  label="Claimed Location (Optional)"
                  icon={MapPin}
                  value={claimedLocation}
                  onChange={(e) => setClaimedLocation(e.target.value)}
                  placeholder="e.g., Miami, Florida"
                />
                <GlassInput
                  label="Claimed Date (Optional)"
                  icon={Calendar}
                  type="date"
                  value={claimedDate}
                  onChange={(e) => setClaimedDate(e.target.value)}
                />
              </div>

              <div className="pt-2">
                <GlassButton
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={!file || isProcessing}
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isProcessing ? 'Running Multimodal Pipeline…' : 'Analyze Image & Verify Claim'}
                  </span>
                </GlassButton>
              </div>
            </GlassCard>
          </form>

          {/* Live Backend Pipeline Status */}
          <div className="lg:col-span-5 space-y-4">
            <AnalysisTimeline
              currentStage={jobState?.stage || (isUploading ? 1 : 0)}
              status={jobState?.status || (isUploading ? 'processing' : 'idle')}
              logs={jobState?.logs || []}
            />

            {jobState?.status === 'completed' && (
              <GlassCard className="border-emerald-400/35 bg-emerald-500/10">
                <p className="text-sm font-semibold text-[#F5F7FF]">
                  Investigation Report Ready
                </p>
                <p className="text-xs text-[#AAB5CC] mt-1">
                  All 7 forensic stages completed for <span className="font-mono-tech text-[#38DDF5]">{jobState.analysisId}</span>.
                </p>
                <GlassButton
                  className="w-full mt-4"
                  onClick={() => navigate(`/reports/${jobState.analysisId}`)}
                >
                  <span>Open Full Verification Report</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassButton>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
