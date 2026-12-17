import { useId } from 'react';

export function GlassInput({
  label,
  icon: Icon,
  hint,
  error,
  className = '',
  inputClassName = '',
  ...props
}) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-[#AAB5CC]">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon className="w-4 h-4 text-[#77849E] absolute left-3.5 pointer-events-none" aria-hidden="true" />
        )}
        <input
          id={id}
          className={`w-full rounded-2xl bg-white/[0.05] border border-white/[0.14] text-[#F5F7FF] placeholder-[#77849E] backdrop-blur-md transition-all duration-200 focus:bg-white/[0.08] focus:border-[#4DA3FF] focus:shadow-[0_0_20px_-4px_rgba(77,163,255,0.45)] focus:outline-none py-2.5 ${
            Icon ? 'pl-10 pr-4' : 'px-4'
          } text-sm ${inputClassName}`}
          {...props}
        />
      </div>
      {hint && !error && <p className="text-xs text-[#77849E]">{hint}</p>}
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}

export function GlassTextarea({
  label,
  hint,
  error,
  rightAction,
  className = '',
  textareaClassName = '',
  ...props
}) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {(label || rightAction) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-[#AAB5CC]">
              {label}
            </label>
          )}
          {rightAction}
        </div>
      )}
      <textarea
        id={id}
        className={`w-full rounded-2xl bg-white/[0.05] border border-white/[0.14] text-[#F5F7FF] placeholder-[#77849E] backdrop-blur-md transition-all duration-200 focus:bg-white/[0.08] focus:border-[#4DA3FF] focus:shadow-[0_0_22px_-4px_rgba(77,163,255,0.45)] focus:outline-none p-4 text-sm resize-y ${textareaClassName}`}
        {...props}
      />
      {hint && !error && <p className="text-xs text-[#77849E]">{hint}</p>}
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}

export default GlassInput;
