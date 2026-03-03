import PatientIntakeForm from '../components/PatientIntakeForm';
import { PlusCircle } from 'lucide-react';

export default function NewPrescription() {
  return (
    <div className="bg-clinic-bg min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-clinic-primary/10 rounded-xl flex items-center justify-center">
              <PlusCircle className="w-5 h-5 text-clinic-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-clinic-dark">New Prescription</h1>
              <p className="text-sm text-muted-foreground">Pammit Healthcare Physiotherapy Clinic</p>
            </div>
          </div>
          <p className="text-muted-foreground mt-2">
            Enter patient details and symptoms to generate an AI-powered physiotherapy prescription.
          </p>
        </div>
        <PatientIntakeForm />
      </div>
    </div>
  );
}
