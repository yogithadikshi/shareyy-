export const BRAND = {
  name: 'Shareeyy!',
  tagline: 'Share Anything. Anywhere. Instantly.',
  supportEmail: 'support@shareeyy.app',
} as const

export const SUPPORTED_FILE_EXTENSIONS = [
  'JPG',
  'PNG',
  'WEBP',
  'MP4',
  'PDF',
  'DOCX',
  'XLSX',
  'ZIP',
  'TXT',
] as const

export const ROOM_POLICY = {
  defaultMaxDevices: 6,
  roomTtlMinutes: 30,
  chunkSizeBytes: 32 * 1024,
} as const
