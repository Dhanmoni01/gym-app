export const statusColors = {
  // Success
  gmColorStatusSuccessBg: 'rgba(76, 175, 80, 0.12)',
  gmColorStatusSuccessText: '#66BB6A',
  gmColorStatusSuccessBorder: '#4CAF50',
  gmColorStatusSuccessIcon: '#4CAF50',

  // Warning
  gmColorStatusWarningBg: 'rgba(255, 152, 0, 0.12)',
  gmColorStatusWarningText: '#FFA726',
  gmColorStatusWarningBorder: '#FF9800',
  gmColorStatusWarningIcon: '#FF9800',

  // Danger
  gmColorStatusDangerBg: 'rgba(244, 67, 54, 0.12)',
  gmColorStatusDangerText: '#EF5350',
  gmColorStatusDangerBorder: '#F44336',
  gmColorStatusDangerIcon: '#F44336',

  // Info
  gmColorStatusInfoBg: 'rgba(33, 150, 243, 0.12)',
  gmColorStatusInfoText: '#42A5F5',
  gmColorStatusInfoBorder: '#2196F3',
  gmColorStatusInfoIcon: '#2196F3',

  // Neutral
  gmColorStatusNeutralBg: 'rgba(158, 158, 158, 0.12)',
  gmColorStatusNeutralText: '#BDBDBD',
  gmColorStatusNeutralBorder: '#9E9E9E',
  gmColorStatusNeutralIcon: '#9E9E9E',
} as const;

export type StatusColorKey = keyof typeof statusColors;
