import { useRef } from 'react';
import type { DetailedPrescription } from '../backend';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Printer,
  Activity,
  Calendar,
  User,
  Clock,
  Layers,
  CheckCircle2,
  FileText,
  Dumbbell,
  Zap,
  Info,
  Timer,
} from 'lucide-react';

interface PatientDetails {
  symptoms?: string;
}

interface PrescriptionCardProps {
  prescription: DetailedPrescription;
  patientDetails?: PatientDetails;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export default function PrescriptionCard({ prescription, patientDetails }: PrescriptionCardProps) {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const prescriptionDate = prescription.date ? formatDate(prescription.date) : today;

  return (
    <>
      {/* Print Action */}
      <div className="flex justify-end mb-4 print:hidden">
        <Button
          onClick={handlePrint}
          className="bg-clinic-primary hover:bg-clinic-secondary text-white"
        >
          <Printer className="w-4 h-4 mr-2" />
          Print Prescription
        </Button>
      </div>

      {/* Prescription Card */}
      <div
        ref={printRef}
        className="bg-white rounded-2xl border border-clinic-border shadow-md overflow-hidden print:shadow-none print:border print:rounded-none"
      >
        {/* Clinic Header */}
        <div className="bg-gradient-to-r from-clinic-primary to-clinic-secondary p-6 text-white print:bg-clinic-primary">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-tight">Pammit Healthcare</h1>
                <p className="text-base font-semibold text-white/90">Physiotherapy Clinic</p>
                <p className="text-sm text-white/75 mt-0.5">Paprola, Himachal Pradesh</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/70 uppercase tracking-wider font-medium">Prescription</p>
              <p className="text-sm font-semibold text-white mt-1">{prescriptionDate}</p>
            </div>
          </div>
        </div>

        {/* Prescription Body */}
        <div className="p-6 space-y-6">

          {/* Patient Details */}
          <section>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              Patient Information
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-clinic-bg rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Patient Name</p>
                <p className="font-semibold text-clinic-dark mt-0.5">{prescription.patientName}</p>
              </div>
              <div className="bg-clinic-bg rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Age</p>
                <p className="font-semibold text-clinic-dark mt-0.5">{prescription.age.toString()} years</p>
              </div>
              <div className="bg-clinic-bg rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="font-semibold text-clinic-dark mt-0.5">{prescriptionDate}</p>
              </div>
            </div>
            {patientDetails?.symptoms && (
              <div className="mt-3 bg-clinic-bg rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Presenting Symptoms</p>
                <p className="font-medium text-clinic-dark mt-0.5 text-sm leading-relaxed">{patientDetails.symptoms}</p>
              </div>
            )}
          </section>

          <Separator className="bg-clinic-border" />

          {/* Diagnosis */}
          <section>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              Diagnosis & Treatment Summary
            </h2>
            <div className="space-y-3">
              <div className="border-l-4 border-clinic-primary pl-4 py-1">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Diagnosis</p>
                <p className="text-clinic-dark font-semibold text-base mt-1">{prescription.diagnosis}</p>
              </div>
              <div className="border-l-4 border-clinic-accent pl-4 py-1">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Treatment Approach</p>
                <p className="text-clinic-dark font-medium mt-1">{prescription.summary}</p>
              </div>
            </div>
          </section>

          <Separator className="bg-clinic-border" />

          {/* Session Schedule */}
          <section>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Treatment Schedule
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-clinic-primary/10 to-clinic-primary/5 border border-clinic-primary/20 rounded-xl p-4 text-center">
                <div className="w-10 h-10 bg-clinic-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Activity className="w-5 h-5 text-clinic-primary" />
                </div>
                <p className="text-3xl font-bold text-clinic-primary">{prescription.numberOfSessions.toString()}</p>
                <p className="text-xs text-muted-foreground mt-1 font-medium">Total Sessions</p>
              </div>
              <div className="bg-gradient-to-br from-clinic-accent/10 to-clinic-accent/5 border border-clinic-accent/20 rounded-xl p-4 text-center">
                <div className="w-10 h-10 bg-clinic-accent/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-5 h-5 text-clinic-accent" />
                </div>
                <p className="text-sm font-bold text-clinic-dark leading-tight">{prescription.sessionFrequency}</p>
                <p className="text-xs text-muted-foreground mt-1 font-medium">Session Frequency</p>
              </div>
              <div className="bg-gradient-to-br from-clinic-secondary/10 to-clinic-secondary/5 border border-clinic-secondary/20 rounded-xl p-4 text-center">
                <div className="w-10 h-10 bg-clinic-secondary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Calendar className="w-5 h-5 text-clinic-secondary" />
                </div>
                <p className="text-3xl font-bold text-clinic-secondary">{prescription.durationWeeks.toString()}</p>
                <p className="text-xs text-muted-foreground mt-1 font-medium">Weeks Duration</p>
              </div>
            </div>
          </section>

          <Separator className="bg-clinic-border" />

          {/* Recommended Exercises */}
          {prescription.exercises && prescription.exercises.length > 0 && (
            <>
              <section>
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5" />
                  Recommended Exercises
                </h2>
                <div className="space-y-3">
                  {prescription.exercises.map((exercise, idx) => (
                    <div
                      key={idx}
                      className="border border-clinic-border rounded-xl overflow-hidden"
                    >
                      <div className="flex items-center gap-3 bg-clinic-primary/5 px-4 py-2.5 border-b border-clinic-border">
                        <div className="w-6 h-6 bg-clinic-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-bold">{idx + 1}</span>
                        </div>
                        <p className="font-semibold text-clinic-dark text-sm">{exercise.name}</p>
                      </div>
                      <div className="px-4 py-3 space-y-2">
                        <div className="flex flex-wrap gap-3">
                          {exercise.sets && (
                            <div className="flex items-center gap-1.5 bg-clinic-primary/8 rounded-lg px-3 py-1.5">
                              <Layers className="w-3.5 h-3.5 text-clinic-primary" />
                              <span className="text-xs font-semibold text-clinic-primary">{exercise.sets}</span>
                            </div>
                          )}
                          {exercise.reps && (
                            <div className="flex items-center gap-1.5 bg-clinic-accent/10 rounded-lg px-3 py-1.5">
                              <Activity className="w-3.5 h-3.5 text-clinic-accent" />
                              <span className="text-xs font-semibold text-clinic-accent">{exercise.reps}</span>
                            </div>
                          )}
                        </div>
                        {exercise.instructions && (
                          <div className="flex items-start gap-2 mt-1">
                            <Info className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-muted-foreground leading-relaxed">{exercise.instructions}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <Separator className="bg-clinic-border" />
            </>
          )}

          {/* Physiotherapy Modalities */}
          {prescription.modalities && prescription.modalities.length > 0 && (
            <>
              <section>
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  Physiotherapy Modalities
                </h2>
                <div className="space-y-3">
                  {prescription.modalities.map((modality, idx) => (
                    <div
                      key={idx}
                      className="border border-clinic-border rounded-xl overflow-hidden"
                    >
                      <div className="flex items-center gap-3 bg-clinic-secondary/5 px-4 py-2.5 border-b border-clinic-border">
                        <div className="w-6 h-6 bg-clinic-secondary rounded-full flex items-center justify-center flex-shrink-0">
                          <Zap className="w-3 h-3 text-white" />
                        </div>
                        <p className="font-semibold text-clinic-dark text-sm">{modality.name}</p>
                      </div>
                      <div className="px-4 py-3 space-y-2">
                        <div className="flex flex-wrap gap-3">
                          {modality.sessionDuration > 0 && (
                            <div className="flex items-center gap-1.5 bg-clinic-secondary/8 rounded-lg px-3 py-1.5">
                              <Timer className="w-3.5 h-3.5 text-clinic-secondary" />
                              <span className="text-xs font-semibold text-clinic-secondary">
                                {modality.sessionDuration.toString()} min/session
                              </span>
                            </div>
                          )}
                          {modality.frequencyHz !== undefined && modality.frequencyHz !== null && (
                            <div className="flex items-center gap-1.5 bg-clinic-primary/8 rounded-lg px-3 py-1.5">
                              <Activity className="w-3.5 h-3.5 text-clinic-primary" />
                              <span className="text-xs font-semibold text-clinic-primary">
                                {modality.frequencyHz.toString()} Hz
                              </span>
                            </div>
                          )}
                          {modality.intensity && (
                            <div className="flex items-center gap-1.5 bg-clinic-accent/10 rounded-lg px-3 py-1.5">
                              <Layers className="w-3.5 h-3.5 text-clinic-accent" />
                              <span className="text-xs font-semibold text-clinic-accent">{modality.intensity}</span>
                            </div>
                          )}
                        </div>
                        {modality.instructions && (
                          <div className="flex items-start gap-2 mt-1">
                            <Info className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-muted-foreground leading-relaxed">{modality.instructions}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <Separator className="bg-clinic-border" />
            </>
          )}

          {/* Clinical Notes */}
          {prescription.notes && prescription.notes.length > 0 && (
            <>
              <section>
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Clinical Notes & Recommendations
                </h2>
                <ul className="space-y-2">
                  {prescription.notes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-clinic-primary flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-clinic-dark">{note}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <Separator className="bg-clinic-border" />
            </>
          )}

          {/* Footer */}
          <div className="pt-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs text-muted-foreground">Prescribed by</p>
                <p className="text-sm font-semibold text-clinic-dark">Pammit Healthcare Physiotherapy Clinic</p>
                <p className="text-xs text-muted-foreground">Paprola, Himachal Pradesh</p>
              </div>
              <div className="text-right">
                <Badge variant="outline" className="border-clinic-primary text-clinic-primary text-xs">
                  AI-Generated Prescription
                </Badge>
                <p className="text-xs text-muted-foreground mt-1">Date: {prescriptionDate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
