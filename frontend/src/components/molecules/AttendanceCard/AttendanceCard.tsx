import React from 'react';
import { Avatar } from '@Components/atoms/Avatar';
import { Badge } from '@Components/atoms/Badge';
import { Button } from '@Components/atoms/Button';
import { formatTime, formatDuration } from '@Utils/formatDate';
import { CardContainer, Duration, TimeInfo, TimeLabel, TimeValue } from './AttendanceCard.styled';
import type { AttendanceCardProps } from './AttendanceCard.types';

const AttendanceCard: React.FC<AttendanceCardProps> = ({ record, onCheckOut }) => {
  const isActive = record.status === 'checked_in';

  return (
    <CardContainer>
      <Avatar
        src={record.memberAvatarUrl}
        initials={record.memberName.slice(0, 2)}
        alt={record.memberName}
        size="sm"
      />
      <TimeInfo>
        <TimeValue>{record.memberName}</TimeValue>
        <TimeLabel>
          In: {formatTime(record.checkInTime)}
          {record.checkOutTime && ` · Out: ${formatTime(record.checkOutTime)}`}
        </TimeLabel>
      </TimeInfo>
      {record.duration && <Duration>{formatDuration(record.duration)}</Duration>}
      <Badge variant={isActive ? 'success' : 'neutral'} size="sm" dot>
        {isActive ? 'Active' : 'Completed'}
      </Badge>
      {isActive && onCheckOut && (
        <Button variant="outline" size="xs" onClick={() => onCheckOut(record.id)}>
          Check Out
        </Button>
      )}
    </CardContainer>
  );
};

export default AttendanceCard;
