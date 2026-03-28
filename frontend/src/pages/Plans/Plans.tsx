import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button } from '@Components/atoms/Button';
import { Modal } from '@Components/molecules/Modal';
import { PlanCard } from '@Components/molecules/PlanCard';
import { WorkoutPlanForm } from '@Components/organisms/WorkoutPlanForm';
import { Topbar } from '@Components/organisms/Topbar';
import { useAppDispatch, useAppSelector } from '@Store/store';
import { fetchPlansThunk, createPlanThunk } from '@Store/plans/actions';
import { selectPlans, selectPlansLoading } from '@Store/plans/selectors';
import type { CreatePlanPayload } from '@Types/plan.types';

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

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(22rem, 1fr));
  gap: 1.25rem;
`;

const Plans: React.FC = () => {
  const dispatch = useAppDispatch();
  const plans = useAppSelector(selectPlans);
  const _isLoading = useAppSelector(selectPlansLoading);
  const [showCreate, setShowCreate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchPlansThunk());
  }, [dispatch]);

  const handleCreate = async (values: CreatePlanPayload) => {
    setIsSubmitting(true);
    await dispatch(createPlanThunk(values));
    setIsSubmitting(false);
    setShowCreate(false);
  };

  return (
    <>
      <Topbar title="Workout Plans" />
      <PageWrapper>
        <PageHeader>
          <PageTitle>Plans ({plans.length})</PageTitle>
          <Button variant="primary" size="md" onClick={() => setShowCreate(true)}>
            + New Plan
          </Button>
        </PageHeader>
        <PlansGrid>
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </PlansGrid>
      </PageWrapper>

      <Modal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create Workout Plan"
        size="lg"
      >
        <WorkoutPlanForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreate(false)}
          isSubmitting={isSubmitting}
        />
      </Modal>
    </>
  );
};

export default Plans;
