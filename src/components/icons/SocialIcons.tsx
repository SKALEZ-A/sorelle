type IconProps = React.SVGProps<SVGSVGElement>;

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.11V9.75a5.73 5.73 0 0 0-.77-.05A5.69 5.69 0 1 0 15.54 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21.5 21.5 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21h3.1Z" />
    </svg>
  );
}

export function PinterestIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.5 2 3.7 5.97 3.7 9.28c0 2 .76 3.79 2.39 4.45.27.11.5 0 .58-.29l.24-.92c.08-.29.05-.39-.17-.65-.47-.55-.77-1.27-.77-2.28 0-2.94 2.2-5.57 5.73-5.57 3.12 0 4.84 1.91 4.84 4.46 0 3.35-1.48 6.18-3.69 6.18-1.22 0-2.13-1-1.84-2.25.35-1.47 1.03-3.06 1.03-4.13 0-.95-.51-1.74-1.57-1.74-1.25 0-2.25 1.29-2.25 3.02 0 1.1.37 1.85.37 1.85l-1.5 6.35c-.44 1.88-.07 4.19-.03 4.42.02.14.19.17.27.07.11-.15 1.58-1.96 2.08-3.77l.81-3.15c.4.76 1.56 1.43 2.8 1.43 3.69 0 6.19-3.36 6.19-7.86C19.2 5.2 16.32 2 12.04 2Z" />
    </svg>
  );
}
