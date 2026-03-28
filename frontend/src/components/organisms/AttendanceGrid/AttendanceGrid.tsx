import React from 'react';
import { AttendanceCard } from '@Components/molecules/AttendanceCard';
import { Spinner } from '@Components/atoms/Spinner';
import { EmptyState, GridWrapper } from './AttendanceGrid.styled';
import type { AttendanceGridProps } from './AttendanceGrid.types';

const AttendanceGrid: React.FC<AttendanceGridProps> = ({ records, isLoading, onCheckOut }) => {
  if (isLoading) {
    return (
      <GridWrapper>
        <EmptyState>
          <Spinner size="lg" />
        </EmptyState>
      </GridWrapper>
    );
  }

  return (
    <GridWrapper>
      {records.length === 0 ? (
        <EmptyState>No attendance records for today.</EmptyState>
      ) : (
        records.map((record) => (
          <AttendanceCard key={record.id} record={record} onCheckOut={onCheckOut} />
        ))
      )}
    </GridWrapper>
  );
};

export default AttendanceGrid;
