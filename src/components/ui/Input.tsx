import React from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export function Input({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label &&
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[#2D2D2D] mb-1.5">

          {label}
        </label>
      }
      <input
        id={inputId}
        className={`
          w-full px-4 py-3 rounded-lg border bg-white/50 backdrop-blur-sm transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[#B76E79] focus:border-transparent
          placeholder:text-gray-400
          ${error ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 hover:border-[#B76E79]/50'}
          ${className}
        `}
        {...props} />

      {error &&
      <p className="mt-1 text-sm text-red-500 animate-fadeIn">{error}</p>
      }
    </div>);

}
interface TextAreaProps extends
  React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}
export function TextArea({
  label,
  error,
  className = '',
  id,
  ...props
}: TextAreaProps) {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label &&
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[#2D2D2D] mb-1.5">

          {label}
        </label>
      }
      <textarea
        id={inputId}
        className={`
          w-full px-4 py-3 rounded-lg border bg-white/50 backdrop-blur-sm transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[#B76E79] focus:border-transparent
          placeholder:text-gray-400 min-h-[120px] resize-y
          ${error ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 hover:border-[#B76E79]/50'}
          ${className}
        `}
        {...props} />

      {error &&
      <p className="mt-1 text-sm text-red-500 animate-fadeIn">{error}</p>
      }
    </div>);

}