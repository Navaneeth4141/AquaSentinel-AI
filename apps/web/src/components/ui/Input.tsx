import type { InputHTMLAttributes } from 'react';

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`auth-input block w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-leaf-600 ${props.className ?? ''}`} />;
}
