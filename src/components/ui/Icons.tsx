const paths = {
  arrow: 'M7 17 17 7M8.5 7H17v8.5',
  left: 'M19 12H5m6-6-6 6 6 6',
  right: 'M5 12h14m-6-6 6 6-6 6',
  pause: 'M9 6v12M15 6v12',
  play: 'M9 6.5v11l9-5.5Z',
  close: 'M6 6l12 12M18 6 6 18',
  phone:
    'M5 4h3.6l1.7 4.4-2.1 1.5a12 12 0 0 0 5.9 5.9l1.5-2.1L20 15.4V19a1.6 1.6 0 0 1-1.7 1.6A15.6 15.6 0 0 1 3.4 5.7 1.6 1.6 0 0 1 5 4Z',
  home: 'M4 10.8 12 4l8 6.8V19a1 1 0 0 1-1 1h-4.6v-5.6H9.6V20H5a1 1 0 0 1-1-1Z',
  works:
    'M5 4.5h14A1.5 1.5 0 0 1 20.5 6v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18V6A1.5 1.5 0 0 1 5 4.5ZM3.8 16.5l4.7-4.7 4 4 2.7-2.7 5 5M15.5 8.5h.01',
  roller:
    'M5.5 4h11A1.5 1.5 0 0 1 18 5.5v3a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 8.5v-3A1.5 1.5 0 0 1 5.5 4ZM18 7h2.5v5.5H12V15M10.5 15h3v5.5h-3Z',
  mail: 'M5 5.5h14A1.5 1.5 0 0 1 20.5 7v10a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17V7A1.5 1.5 0 0 1 5 5.5ZM4 7l8 6 8-6',
}

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20l1.2-4A8 8 0 1 1 8.2 19L4 20Z" />
      <path d="M9 8.6c-.5 2.8 3 6.5 6 6.4l.9-1.6-2-1.1-.9.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.9-1-2Z" />
    </svg>
  )
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </svg>
  )
}
