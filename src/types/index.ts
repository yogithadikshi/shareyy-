export type DeviceType = 'Laptop' | 'Desktop' | 'Android' | 'iPhone' | 'Tablet'

export type ConnectionStatus = 'Connected' | 'Connecting' | 'Disconnected'

export type TransferStatus =
  | 'Pending'
  | 'InProgress'
  | 'Completed'
  | 'Cancelled'
  | 'Failed'

export interface DeviceInfo {
  id: string
  deviceName: string
  deviceType: DeviceType
  connectionStatus: ConnectionStatus
  connectedAt: string
}

export interface RoomSummary {
  roomCode: string
  expiresAt: string
  maxDevices: number
  isActive: boolean
  participants: DeviceInfo[]
}

export interface TransferItem {
  id: string
  fileName: string
  fileType: string
  fileSizeBytes: number
  senderName: string
  receiverName: string
  progressPercent: number
  speedBytesPerSec: number
  etaSeconds: number | null
  status: TransferStatus
}
