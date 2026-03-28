export type AttendanceStatus = 'checked_in' | 'checked_out' | 'absent' | 'late';

export type CheckInMethod = 'manual' | 'qr_code' | 'rfid' | 'biometric';

export interface AttendanceRecord {
  id: string;
  memberId: string;
  memberName: string;
  memberAvatarUrl?: string;
  checkInTime: string;
  checkOutTime?: string;
  duration?: number; // in minutes
  status: AttendanceStatus;
  method: CheckInMethod;
  notes?: string;
  date: string;
}

export interface AttendanceStats {
  totalCheckIns: number;
  uniqueMembers: number;
  averageDuration: number;
  peakHour: string;
  peakDay: string;
  comparedToLastWeek: number; // percentage change
}

export interface CheckInPayload {
  memberId: string;
  method?: CheckInMethod;
  notes?: string;
}

export interface CheckOutPayload {
  attendanceId: string;
  notes?: string;
}

export interface AttendanceFilters {
  date?: string;
  dateFrom?: string;
  dateTo?: string;
  memberId?: string;
  status?: AttendanceStatus;
  page?: number;
  limit?: number;
}
