import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, RefreshCw, Trash2, Image as ImageIcon } from 'lucide-react';
import GlassButton from './GlassButton';

export default function UploadDropzone({
  file,
  previewUrl,
  uploadProgress = 0,
  isUploading = false,
  onFileSelect,
  onRemove,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files) => {
    if (!files || files.length === 0) return;
    const selected = files[0];
    if (!selected.type.startsWith('image/')) return;
    onFileSelect(selected);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`relative rounded-[22px] border-2 border-dashed transition-all duration-200 overflow-hidden backdrop-blur-xl ${
        isDragging
          ? 'border-[#38DDF5] bg-[#4DA3FF]/15 shadow-[0_0_32px_-6px_rgba(56,221,245,0.45)]'
          : 'border-white/[0.18] bg-white/[0.04] hover:border-[#4DA3FF]/45 hover:bg-white/[0.06]'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label="Upload image for verification"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {!previewUrl ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full py-14 px-6 flex flex-col items-center justify-center text-center cursor-pointer"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4DA3FF]/25 to-[#9B7BFF]/25 border border-white/[0.18] flex items-center justify-center text-[#38DDF5] mb-4 shadow-[0_0_24px_-4px_rgba(77,163,255,0.45)]"
          >
            <UploadCloud className="w-8 h-8" aria-hidden="true" />
          </motion.div>
          <p className="text-base font-display font-semibold text-[#F5F7FF]">
            Drag & drop an image here, or click to browse
          </p>
          <p className="text-xs text-[#AAB5CC] mt-1.5 max-w-md">
            Supports JPEG, PNG, WebP up to 15 MB. Original files with intact EXIF headers yield highest forensic accuracy.
          </p>
        </button>
      ) : (
        <div className="p-4 sm:p-5">
          <div className="relative rounded-2xl overflow-hidden bg-[#080D1B]/70 border border-white/[0.12] flex items-center justify-center max-h-80">
            <img
              src={previewUrl}
              alt="Selected evidence preview"
              className="max-h-80 w-auto object-contain"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-[#4DA3FF]">
                <ImageIcon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#F5F7FF] truncate">{file?.name}</p>
                <p className="text-xs text-[#77849E]">
                  {file ? `${(file.size / 1024).toFixed(1)} KB` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <GlassButton
                variant="secondary"
                size="sm"
                disabled={isUploading}
                onClick={() => inputRef.current?.click()}
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Replace</span>
              </GlassButton>
              <GlassButton
                variant="danger"
                size="sm"
                disabled={isUploading}
                onClick={onRemove}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Remove</span>
              </GlassButton>
            </div>
          </div>

          {isUploading && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-[#AAB5CC] mb-1">
                <span>Uploading evidence payload…</span>
                <span className="font-mono-tech">{uploadProgress}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#4DA3FF] to-[#38DDF5] transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
