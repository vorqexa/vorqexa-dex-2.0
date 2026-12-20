type IconProps = { className?: string };

function Icon({
  d,
  className = "h-[17px] w-[17px]",
}: IconProps & { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`flex-none fill-current transition-transform duration-200 group-hover:-translate-y-px ${className}`}
    >
      <path d={d} />
    </svg>
  );
}

export const XIcon = ({ className }: IconProps) => (
  <Icon className={className} d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.24-8.28L2.8 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.9h1.73L8.29 3.98H6.44L17.8 19.9Z" />
);
export const TelegramIcon = ({ className }: IconProps) => (
  <Icon className={className} d="M21.6 3.4 2.9 10.62c-1.28.5-1.27 1.2-.23 1.5l4.8 1.5 1.84 5.65c.22.62.11.87.76.87.5 0 .72-.23.99-.5l2.33-2.26 4.84 3.57c.89.49 1.53.23 1.75-.82l3.16-14.9c.32-1.28-.49-1.86-1.25-1.76ZM8.2 13.28l10.88-6.87c.51-.31.98-.14.6.2l-8.8 7.95-.34 3.64-1.54-4.92-3.78-1.18 2.98-.82Z" />
);
export const GithubIcon = ({ className }: IconProps) => (
  <Icon className={className} d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.49.09.67-.21.67-.47v-1.67c-2.73.59-3.31-1.16-3.31-1.16-.45-1.14-1.1-1.44-1.1-1.44-.9-.61.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.18-.25-4.47-1.09-4.47-4.86 0-1.07.38-1.95 1.03-2.64-.1-.25-.45-1.25.1-2.61 0 0 .84-.27 2.69 1.01A9.4 9.4 0 0 1 12 7.04c.85 0 1.71.11 2.51.34 1.85-1.28 2.69-1.01 2.69-1.01.55 1.36.2 2.36.1 2.61.64.69 1.03 1.57 1.03 2.64 0 3.78-2.29 4.61-4.48 4.85.36.31.68.92.68 1.85v2.74c0 .27.18.57.68.47A9.8 9.8 0 0 0 12 2.2Z" />
);
export const YoutubeIcon = ({ className }: IconProps) => (
  <Icon className={className} d="M23.5 6.2a3 3 0 0 0-2.11-2.12C19.53 3.57 12 3.57 12 3.57s-7.53 0-9.39.51A3 3 0 0 0 .5 6.2 31.1 31.1 0 0 0 0 12a31.1 31.1 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.12c1.86.51 9.39.51 9.39.51s7.53 0 9.39-.51a3 3 0 0 0 2.11-2.12A31.1 31.1 0 0 0 24 12a31.1 31.1 0 0 0-.5-5.8ZM9.55 15.98V8.02L16.18 12l-6.63 3.98Z" />
);
export const DocIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <Icon
    className={className}
    d="M6 2h8l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.8V7h3.2L13 3.8ZM8 11h8v1.6H8V11Zm0 3.4h8V16H8v-1.6Zm0 3.4h5v1.6H8v-1.6Z"
  />
);