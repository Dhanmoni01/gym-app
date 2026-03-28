import React, { useEffect } from 'react';
import styled from 'styled-components';
import { Button } from '@Components/atoms/Button';
import { AttendanceGrid } from '@Components/organisms/AttendanceGrid';
import { Topbar } from '@Components/organisms/Topbar';
import { useAttendance } from '@Hooks/useAttendance';
import { formatDate } from '@Utils/formatDate';

const PageWrapper = styled.div`padding: 5rem 1.5rem 2rem;`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const PageTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0;
`;

const Attendance: React.FC = () => {
  const { records, isLoading, isCheckingIn, fetchRecords, checkOut } = useAttendance();

  useEffect(() => {
    fetchRecords({ date: new Date().toISOString().split('T')[0] });
  }, []);

  return (
    <>
      <Topbar title="Attendance" />
      <PageWrapper>
        <PageHeader>
          <PageTitle>Today — {formatDate(new Date())}</PageTitle>
          <Button variant="primary" size="md" isLoading={isCheckingIn}>
            + Manual Check-In
          </Button>
        </PageHeader>
        <AttendanceGrid
          records={records}
          isLoading={isLoading}
          onCheckOut={(id) => checkOut({ attendanceId: id })}
        />
      </PageWrapper>
    </>
  );
};

export default Attendance;
