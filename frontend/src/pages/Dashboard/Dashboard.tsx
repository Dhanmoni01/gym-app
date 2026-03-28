import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar } from '@Components/organisms/Topbar';
import { useToast } from '@Hooks/useToast';
import {
  ActivityDot,
  ActivityItem,
  ActivityList,
  ActivityText,
  ActivityTime,
  ChartArea,
  ChartBar,
  DashCard,
  DashCardBody,
  DashCardHead,
  DashCardSub,
  DashCardTitle,
  DashStatCard,
  DashboardWrapper,
  DayLabel,
  DayLabels,
  ExpiresText,
  MemberAvatar,
  MemberCell,
  MemberName,
  MiddleGrid,
  PageBody,
  PlanBadge,
  QuickActionCard,
  QuickActionIcon,
  QuickActionSub,
  QuickActionTitle,
  QuickActionsGrid,
  QuickActionsLabel,
  ReminderBtn,
  StatChange,
  StatIconBox,
  StatLabel,
  StatNumber,
  StatCardTop,
  StatsGrid,
  StyledTable,
  TableHeader,
  TableRow,
  TableTitle,
  TableWrapper,
  Td,
  Th,
  ToastItem,
  ToastStack,
  ToastDismiss,
  ViewAllLink,
} from './Dashboard.styled';

/* ── Static data ── */

const STATS = [
  {
    number: '1,284',
    label: 'Total Members',
    change: '+12% vs last month',
    positive: true,
    icon: '👥',
    iconBg: 'rgba(255, 87, 34, 0.15)',
  },
  {
    number: '847',
    label: 'Active Members',
    change: '+5% vs last month',
    positive: true,
    icon: '✅',
    iconBg: 'rgba(76, 175, 80, 0.15)',
  },
  {
    number: '134',
    label: 'Check-ins Today',
    change: '-3% vs yesterday',
    positive: false,
    icon: '📋',
    iconBg: 'rgba(33, 150, 243, 0.15)',
  },
  {
    number: '₹2.4L',
    label: 'Revenue This Month',
    change: '+18% vs last month',
    positive: true,
    icon: '💰',
    iconBg: 'rgba(255, 193, 7, 0.15)',
  },
];

const BARS = [
  { day: 'Mon', value: 72 },
  { day: 'Tue', value: 85 },
  { day: 'Wed', value: 60 },
  { day: 'Thu', value: 91 },
  { day: 'Fri', value: 78 },
  { day: 'Sat', value: 95 },
  { day: 'Sun', value: 45, isToday: true },
];

const ACTIVITIES = [
  { id: 1, text: 'Priya Sharma checked in', time: '2 min ago', color: '#4CAF50' },
  { id: 2, text: 'New member Rohan Verma registered', time: '15 min ago', color: '#FF5722' },
  { id: 3, text: 'Anita Singh\'s membership expires in 2 days', time: '1 hr ago', color: '#FFA726' },
  { id: 4, text: 'Personal training session completed – Karan Mehta', time: '2 hr ago', color: '#42A5F5' },
  { id: 5, text: 'Monthly revenue target reached 80%', time: '3 hr ago', color: '#AB47BC' },
  { id: 6, text: 'Deepak Nair renewed Gold plan', time: '5 hr ago', color: '#4CAF50' },
  { id: 7, text: 'Equipment maintenance scheduled for tomorrow', time: '6 hr ago', color: '#FFA726' },
];

const EXPIRING = [
  { id: 1, name: 'Anita Singh',   initials: 'AS', plan: 'Gold',     expiresIn: 2,  urgent: true  },
  { id: 2, name: 'Raj Malhotra',  initials: 'RM', plan: 'Silver',   expiresIn: 4,  urgent: true  },
  { id: 3, name: 'Neha Kapoor',   initials: 'NK', plan: 'Platinum', expiresIn: 7,  urgent: false },
  { id: 4, name: 'Suresh Patel',  initials: 'SP', plan: 'Basic',    expiresIn: 10, urgent: false },
  { id: 5, name: 'Kavita Joshi',  initials: 'KJ', plan: 'Gold',     expiresIn: 14, urgent: false },
];

/* ── Sub-components ── */

const AttendanceChart: React.FC = () => {
  const max = Math.max(...BARS.map((b) => b.value));
  return (
    <>
      <ChartArea>
        {BARS.map((bar) => (
          <ChartBar
            key={bar.day}
            $height={Math.round((bar.value / max) * 100)}
            $isToday={!!bar.isToday}
            data-value={bar.value}
            aria-label={`${bar.day}: ${bar.value} check-ins`}
          />
        ))}
      </ChartArea>
      <DayLabels>
        {BARS.map((bar) => (
          <DayLabel key={bar.day} $isToday={!!bar.isToday}>
            {bar.day}
          </DayLabel>
        ))}
      </DayLabels>
    </>
  );
};

const RecentActivity: React.FC = () => (
  <ActivityList>
    {ACTIVITIES.map((item) => (
      <ActivityItem key={item.id}>
        <ActivityDot $color={item.color} />
        <ActivityText>{item.text}</ActivityText>
        <ActivityTime>{item.time}</ActivityTime>
      </ActivityItem>
    ))}
  </ActivityList>
);

interface QuickAction {
  label: string;
  sub: string;
  icon: string;
  iconBg: string;
  onClick: () => void;
}

const QuickActions: React.FC<{ actions: QuickAction[] }> = ({ actions }) => (
  <QuickActionsGrid>
    {actions.map((action) => (
      <QuickActionCard key={action.label} onClick={action.onClick}>
        <QuickActionIcon $bg={action.iconBg}>{action.icon}</QuickActionIcon>
        <QuickActionTitle>{action.label}</QuickActionTitle>
        <QuickActionSub>{action.sub}</QuickActionSub>
      </QuickActionCard>
    ))}
  </QuickActionsGrid>
);

/* ── Page component ── */

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, success } = useToast();

  const handleSendReminder = useCallback(
    (name: string) => {
      success(`Reminder sent to ${name}`);
    },
    [success]
  );

  const quickActions: QuickAction[] = [
    {
      label: 'Add Member',
      sub: 'Register new member',
      icon: '➕',
      iconBg: 'rgba(255, 87, 34, 0.15)',
      onClick: () => navigate('/members/new'),
    },
    {
      label: 'Record Check-in',
      sub: 'Manual attendance entry',
      icon: '📋',
      iconBg: 'rgba(33, 150, 243, 0.15)',
      onClick: () => navigate('/attendance'),
    },
    {
      label: 'Create Plan',
      sub: 'Add membership plan',
      icon: '📦',
      iconBg: 'rgba(76, 175, 80, 0.15)',
      onClick: () => navigate('/plans'),
    },
    {
      label: 'AI Insights',
      sub: 'Get smart recommendations',
      icon: '🤖',
      iconBg: 'rgba(171, 71, 188, 0.15)',
      onClick: () => navigate('/ai'),
    },
  ];

  return (
    <DashboardWrapper>
      <Topbar
        title="Dashboard"
        subtitle="Welcome back, Alex 👋"
        showSearch
        searchPlaceholder="Search members, plans…"
        showNotification
        hasUnreadNotification
        showSettings
      />

      <PageBody>
        {/* Stats row */}
        <StatsGrid>
          {STATS.map((stat) => (
            <DashStatCard key={stat.label}>
              <StatCardTop>
                <StatLabel>{stat.label}</StatLabel>
                <StatIconBox $bg={stat.iconBg}>{stat.icon}</StatIconBox>
              </StatCardTop>
              <StatNumber>{stat.number}</StatNumber>
              <StatChange $positive={stat.positive}>{stat.change}</StatChange>
            </DashStatCard>
          ))}
        </StatsGrid>

        {/* Middle grid: chart + activity */}
        <MiddleGrid>
          <DashCard>
            <DashCardHead>
              <div>
                <DashCardTitle>Weekly Attendance</DashCardTitle>
                <DashCardSub>Check-ins per day this week</DashCardSub>
              </div>
            </DashCardHead>
            <DashCardBody>
              <AttendanceChart />
            </DashCardBody>
          </DashCard>

          <DashCard>
            <DashCardHead>
              <div>
                <DashCardTitle>Recent Activity</DashCardTitle>
                <DashCardSub>Latest events across the gym</DashCardSub>
              </div>
            </DashCardHead>
            <DashCardBody>
              <RecentActivity />
            </DashCardBody>
          </DashCard>
        </MiddleGrid>

        {/* Quick actions */}
        <QuickActionsLabel>Quick Actions</QuickActionsLabel>
        <QuickActions actions={quickActions} />

        {/* Expiring memberships table */}
        <TableWrapper>
          <TableHeader>
            <TableTitle>Expiring Memberships</TableTitle>
            <ViewAllLink onClick={() => navigate('/members?filter=expiring')}>
              View all →
            </ViewAllLink>
          </TableHeader>
          <StyledTable>
            <thead>
              <tr>
                <Th>Member</Th>
                <Th>Plan</Th>
                <Th>Expires In</Th>
                <Th>Action</Th>
              </tr>
            </thead>
            <tbody>
              {EXPIRING.map((member) => (
                <TableRow key={member.id}>
                  <Td>
                    <MemberCell>
                      <MemberAvatar>{member.initials}</MemberAvatar>
                      <MemberName>{member.name}</MemberName>
                    </MemberCell>
                  </Td>
                  <Td>
                    <PlanBadge>{member.plan}</PlanBadge>
                  </Td>
                  <Td>
                    <ExpiresText $urgent={member.urgent}>
                      {member.expiresIn} {member.expiresIn === 1 ? 'day' : 'days'}
                    </ExpiresText>
                  </Td>
                  <Td>
                    <ReminderBtn onClick={() => handleSendReminder(member.name)}>
                      Send Reminder
                    </ReminderBtn>
                  </Td>
                </TableRow>
              ))}
            </tbody>
          </StyledTable>
        </TableWrapper>
      </PageBody>

      {/* Toast stack */}
      <ToastStack>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} $variant={toast.variant}>
            {toast.variant === 'success' && '✅ '}
            {toast.variant === 'error' && '❌ '}
            {toast.variant === 'warning' && '⚠️ '}
            {toast.variant === 'info' && 'ℹ️ '}
            {toast.message}
            <ToastDismiss onClick={() => removeToast(toast.id)} aria-label="Dismiss">
              ✕
            </ToastDismiss>
          </ToastItem>
        ))}
      </ToastStack>
    </DashboardWrapper>
  );
};

export default Dashboard;
