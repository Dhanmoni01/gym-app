import type { AttendanceRecord } from '@Types/attendance.types';

export interface AttendanceCardProps {
  record: AttendanceRecord;
  onCheckOut?: (id: string) => void;
}
