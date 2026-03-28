import type { Member } from '@Types/member.types';

export interface MemberCardProps {
  member: Member;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}
