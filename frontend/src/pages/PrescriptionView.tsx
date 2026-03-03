import { useRouterState, useNavigate } from '@tanstack/react-router';
import type { DetailedPrescription } from '../backend';
import PrescriptionCard from '../components/PrescriptionCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function PrescriptionView() {
  const routerState = useRouterState();
  const navigate = useNavigate();
  const state = routerState.location.state;
  const prescription = state?.prescription as DetailedPrescription | undefined;
  const patientDetails = state?.patientDetails;

  if (!prescription) {
    return (
      <div className="bg-clinic-bg min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No prescription data found.</p>
          <Button
            onClick={() => navigate({ to: '/new-prescription' })}
            className="bg-clinic-primary hover:bg-clinic-secondary text-white"
          >
            Create New Prescription
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-clinic-bg min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 print:hidden">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/new-prescription' })}
            className="text-clinic-primary hover:text-clinic-secondary hover:bg-clinic-primary/5"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            New Prescription
          </Button>
        </div>
        <PrescriptionCard prescription={prescription} patientDetails={patientDetails} />
      </div>
    </div>
  );
}
