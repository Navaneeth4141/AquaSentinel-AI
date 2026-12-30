import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type Props = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline'; size?: 'default' | 'small' }>;
export function Button({ children, variant = 'primary', size = 'default', className = '', ...props }: Props) {
  return <button className={`button ${variant === 'primary' ? 'button-dark' : 'button-outline'} ${size === 'small' ? 'small' : ''} inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600 ${className}`} {...props}>{children}</button>;
}
