import styled from 'styled-components';

export const DashboardWrapper = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.gmColorBackgroundPrimary};
`;

export const PageBody = styled.main`
  padding: 5.5rem 1.5rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

/* ── Stats row ── */
export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.75rem;

  @media (max-width: 1100px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 600px)  { grid-template-columns: 1fr; }
`;

export const DashStatCard = styled.div<{ $accentColor?: string }>`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

export const StatCardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const StatLabel = styled.span`
  font-size: 0.8125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const StatIconBox = styled.div<{ $bg: string }>`
  width: 2.25rem;
  height: 2.25rem;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ $bg }) => $bg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
`;

export const StatNumber = styled.div`
  font-size: 1.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  line-height: 1;
`;

export const StatChange = styled.span<{ $positive: boolean }>`
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ $positive, theme }) =>
    $positive ? theme.colors.gmColorStatusSuccessText : theme.colors.gmColorStatusDangerText};
`;

/* ── Middle grid (chart + activity) ── */
export const MiddleGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 1.25rem;
  margin-bottom: 1.75rem;

  @media (max-width: 1024px) { grid-template-columns: 1fr; }
`;

export const DashCard = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
`;

export const DashCardHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 1.25rem;
  gap: 1rem;
`;

export const DashCardTitle = styled.h3`
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  margin: 0;
`;

export const DashCardSub = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0.25rem 0 0;
`;

export const DashCardBody = styled.div`
  flex: 1;
`;

/* ── Bar chart ── */
export const ChartArea = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  height: 180px;
  padding-bottom: 0.25rem;
`;

export const ChartBar = styled.div<{ $height: number; $isToday: boolean }>`
  flex: 1;
  height: ${({ $height }) => $height}%;
  min-height: 8px;
  border-radius: 4px 4px 0 0;
  background: ${({ $isToday, theme }) =>
    $isToday
      ? theme.colors.gmColorBackgroundAccent
      : theme.colors.gmColorBackgroundElevated};
  transition: background 0.2s, height 0.4s ease;
  cursor: default;
  position: relative;

  &:hover::after {
    content: attr(data-value);
    position: absolute;
    top: -1.75rem;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.6875rem;
    background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
    color: ${({ theme }) => theme.colors.gmColorTextPrimary};
    padding: 0.125rem 0.375rem;
    border-radius: 4px;
    white-space: nowrap;
    pointer-events: none;
  }
`;

export const DayLabels = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

export const DayLabel = styled.span<{ $isToday: boolean }>`
  flex: 1;
  text-align: center;
  font-size: 0.6875rem;
  color: ${({ $isToday, theme }) =>
    $isToday ? theme.colors.gmColorBackgroundAccent : theme.colors.gmColorTextTertiary};
  font-weight: ${({ $isToday, theme }) =>
    $isToday ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.regular};
`;

/* ── Activity feed ── */
export const ActivityList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  overflow-y: auto;
  max-height: 260px;
`;

export const ActivityItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`;

export const ActivityDot = styled.span<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
  margin-top: 0.3rem;
`;

export const ActivityText = styled.span`
  flex: 1;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  line-height: 1.4;
`;

export const ActivityTime = styled.span`
  font-size: 0.6875rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  flex-shrink: 0;
  margin-top: 0.125rem;
`;

/* ── Quick actions ── */
export const QuickActionsLabel = styled.h3`
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  margin: 0 0 1rem;
`;

export const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 1.75rem;

  @media (max-width: 900px)  { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 480px)  { grid-template-columns: 1fr; }
`;

export const QuickActionCard = styled.button`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 1.25rem 1rem;
  cursor: pointer;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gmColorBorderAccent};
    box-shadow: ${({ theme }) => theme.shadows.md};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const QuickActionIcon = styled.div<{ $bg: string }>`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ $bg }) => $bg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.125rem;
`;

export const QuickActionTitle = styled.span`
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  display: block;
`;

export const QuickActionSub = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  display: block;
`;

/* ── Expiring memberships table ── */
export const TableWrapper = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

export const TableHeader = styled.div`
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
`;

export const TableTitle = styled.h3`
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  margin: 0;
`;

export const ViewAllLink = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

  &:hover { text-decoration: underline; }
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Th = styled.th`
  padding: 0.75rem 1.5rem;
  font-size: 0.6875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
`;

export const Td = styled.td`
  padding: 1rem 1.5rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
`;

export const TableRow = styled.tr`
  transition: background 0.15s;

  &:last-child td { border-bottom: none; }
  &:hover td { background: ${({ theme }) => theme.colors.gmColorBackgroundHover}; }
`;

export const MemberCell = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const MemberAvatar = styled.div`
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
  color: ${({ theme }) => theme.colors.gmColorTextAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  flex-shrink: 0;
`;

export const MemberName = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
`;

export const ExpiresText = styled.span<{ $urgent: boolean }>`
  font-size: 0.8125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ $urgent, theme }) =>
    $urgent ? theme.colors.gmColorStatusDangerText : theme.colors.gmColorStatusWarningText};
`;

export const PlanBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.625rem;
  border-radius: 100px;
  font-size: 0.6875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
  color: ${({ theme }) => theme.colors.gmColorTextAccent};
`;

export const ReminderBtn = styled.button`
  background: none;
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 0.3125rem 0.75rem;
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gmColorBorderAccent};
    background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
    color: ${({ theme }) => theme.colors.gmColorTextAccent};
  }
`;

/* ── Toast stack ── */
export const ToastStack = styled.div`
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  z-index: 9999;
`;

export const ToastItem = styled.div<{ $variant: 'success' | 'error' | 'warning' | 'info' }>`
  min-width: 280px;
  max-width: 380px;
  padding: 0.875rem 1.25rem;
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  display: flex;
  align-items: center;
  gap: 0.625rem;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  animation: slideIn 0.2s ease;
  color: ${({ theme }) => theme.colors.gmColorTextHeading};

  background: ${({ $variant, theme }) => {
    switch ($variant) {
      case 'success': return theme.colors.gmColorStatusSuccessBg;
      case 'error':   return theme.colors.gmColorStatusDangerBg;
      case 'warning': return theme.colors.gmColorStatusWarningBg;
      default:        return theme.colors.gmColorBackgroundElevated;
    }
  }};

  border: 1px solid ${({ $variant, theme }) => {
    switch ($variant) {
      case 'success': return theme.colors.gmColorStatusSuccessBorder;
      case 'error':   return theme.colors.gmColorStatusDangerBorder;
      case 'warning': return theme.colors.gmColorStatusWarningBorder;
      default:        return theme.colors.gmColorBorderDefault;
    }
  }};

  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to   { transform: translateX(0);   opacity: 1; }
  }
`;

export const ToastDismiss = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: inherit;
  opacity: 0.6;
  font-size: 0.875rem;
  margin-left: auto;
  padding: 0;
  line-height: 1;

  &:hover { opacity: 1; }
`;
