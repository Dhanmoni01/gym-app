import type { Member } from '@Types/member.types';

export interface MembersTableProps {
  members: Member[];
  isLoading?: boolean;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}
