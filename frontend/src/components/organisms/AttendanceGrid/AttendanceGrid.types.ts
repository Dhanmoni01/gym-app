import type { AttendanceRecord } from '@Types/attendance.types';

export interface AttendanceGridProps {
  records: AttendanceRecord[];
  isLoading?: boolean;
  onCheckOut?: (id: string) => void;
}
