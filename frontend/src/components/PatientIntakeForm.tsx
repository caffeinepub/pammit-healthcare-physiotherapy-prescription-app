import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGeneratePrescription } from '../hooks/useQueries';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, User, Activity, Stethoscope, Sparkles } from 'lucide-react';

interface FormData {
  patientName: string;
  age: string;
  symptoms: string;
}

const initialForm: FormData = {
  patientName: '',
  age: '',
  symptoms: '',
};

// Map common symptom keywords to backend condition strings
function deriveCondition(symptomsText: string): string {
  const lower = symptomsText.toLowerCase();

  if (lower.includes('low back') || lower.includes('lower back') || lower.includes('lumbar')) {
    return 'low back pain';
  }
  if (lower.includes('neck') || lower.includes('cervical')) {
    return 'neck pain';
  }
  if (lower.includes('knee') || lower.includes('osteoarthritis')) {
    return 'knee osteoarthritis';
  }
  if (lower.includes('shoulder impingement') || lower.includes('rotator cuff')) {
    return 'shoulder impingement';
  }
  if (lower.includes('shoulder') || lower.includes('frozen shoulder')) {
    return 'shoulder impingement';
  }
  if (lower.includes('back pain') || lower.includes('back ache')) {
    return 'low back pain';
  }
  if (lower.includes('sciatica') || lower.includes('radiating leg')) {
    return 'low back pain';
  }
  if (lower.includes('elbow') || lower.includes('tennis elbow')) {
    return 'shoulder impingement';
  }
  if (lower.includes('ankle') || lower.includes('foot')) {
    return 'knee osteoarthritis';
  }
  if (lower.includes('hip')) {
    return 'low back pain';
  }
  if (lower.includes('wrist') || lower.includes('hand')) {
    return 'neck pain';
  }
  if (lower.includes('headache') || lower.includes('migraine')) {
    return 'neck pain';
  }
  if (lower.includes('muscle') || lower.includes('spasm') || lower.includes('strain')) {
    return 'low back pain';
  }
  if (lower.includes('stiffness') || lower.includes('joint')) {
    return 'knee osteoarthritis';
  }
  if (lower.includes('pain')) {
    return 'low back pain';
  }

  // Default fallback
  return 'low back pain';
}

// Parse symptoms text into an array of symptom keywords
function parseSymptomsArray(symptomsText: string): string[] {
  const lower = symptomsText.toLowerCase();
  const detected: string[] = [];

  if (lower.includes('spasm') || lower.includes('muscle spasm')) detected.push('muscle spasms');
  if (lower.includes('swelling') || lower.includes('edema') || lower.includes('inflam')) detected.push('swelling');
  if (lower.includes('limited') || lower.includes('restricted') || lower.includes('range of motion') || lower.includes('stiff')) detected.push('limited mobility');

  // If nothing detected, pass the raw text as a single symptom
  if (detected.length === 0) {
    detected.push(symptomsText.trim().split(/[,.\n]/)[0].trim());
  }

  return detected;
}

export default function PatientIntakeForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const navigate = useNavigate();
  const { mutate: generatePrescription, isPending } = useGeneratePrescription();

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.patientName.trim()) newErrors.patientName = 'Patient name is required';
    if (!form.age.trim()) newErrors.age = 'Age is required';
    else if (isNaN(Number(form.age)) || Number(form.age) < 1 || Number(form.age) > 120)
      newErrors.age = 'Enter a valid age (1–120)';
    if (!form.symptoms.trim()) newErrors.symptoms = 'Please describe the symptoms';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    const condition = deriveCondition(form.symptoms);
    const symptomsArray = parseSymptomsArray(form.symptoms);

    generatePrescription(
      {
        patientName: form.patientName.trim(),
        age: Number(form.age),
        symptoms: symptomsArray,
        condition,
      },
      {
        onSuccess: (prescription) => {
          toast.success('Prescription generated successfully!');
          navigate({
            to: '/prescription/view',
            state: {
              prescription,
              patientDetails: {
                symptoms: form.symptoms,
              },
            },
          });
        },
        onError: (error) => {
          toast.error(`Failed to generate prescription: ${error.message}`);
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* AI Info Banner */}
      <div className="flex items-start gap-3 bg-clinic-primary/8 border border-clinic-primary/20 rounded-xl p-4">
        <Sparkles className="w-5 h-5 text-clinic-primary flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-clinic-dark">AI-Powered Prescription Generator</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Enter the patient's name, age, and describe their symptoms. Our system will automatically generate a complete physiotherapy prescription with specific exercises, modalities, and session schedule.
          </p>
        </div>
      </div>

      {/* Patient Information */}
      <Card className="border-clinic-border shadow-sm">
        <CardHeader className="pb-4 border-b border-clinic-border bg-clinic-primary/5 rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-clinic-dark text-base">
            <User className="w-4 h-4 text-clinic-primary" />
            Patient Information
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="patientName" className="text-clinic-dark font-medium">
                Patient Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="patientName"
                placeholder="Full name of the patient"
                value={form.patientName}
                onChange={e => setForm(p => ({ ...p, patientName: e.target.value }))}
                className={errors.patientName ? 'border-destructive' : 'border-clinic-border focus:border-clinic-primary'}
              />
              {errors.patientName && <p className="text-xs text-destructive">{errors.patientName}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="age" className="text-clinic-dark font-medium">
                Age <span className="text-destructive">*</span>
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="Patient age in years"
                min={1}
                max={120}
                value={form.age}
                onChange={e => setForm(p => ({ ...p, age: e.target.value }))}
                className={errors.age ? 'border-destructive' : 'border-clinic-border focus:border-clinic-primary'}
              />
              {errors.age && <p className="text-xs text-destructive">{errors.age}</p>}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Symptoms */}
      <Card className="border-clinic-border shadow-sm">
        <CardHeader className="pb-4 border-b border-clinic-border bg-clinic-primary/5 rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-clinic-dark text-base">
            <Stethoscope className="w-4 h-4 text-clinic-primary" />
            Symptoms & Complaints
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5 space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="symptoms" className="text-clinic-dark font-medium">
              Describe Symptoms <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="symptoms"
              placeholder={`Describe the patient's symptoms in detail. For example:\n• Low back pain radiating to left leg with muscle spasms\n• Neck pain with stiffness and limited range of motion\n• Knee pain with swelling and difficulty walking\n• Shoulder pain with restricted overhead movement`}
              rows={6}
              value={form.symptoms}
              onChange={e => setForm(p => ({ ...p, symptoms: e.target.value }))}
              className={`resize-none text-sm leading-relaxed ${errors.symptoms ? 'border-destructive' : 'border-clinic-border focus:border-clinic-primary'}`}
            />
            {errors.symptoms && <p className="text-xs text-destructive">{errors.symptoms}</p>}
          </div>
          <div className="bg-muted/40 rounded-lg p-3">
            <p className="text-xs text-muted-foreground font-medium mb-1.5">💡 Tip — Include details such as:</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              {[
                'Location of pain (e.g., lower back, neck)',
                'Type of pain (sharp, dull, burning)',
                'Swelling or inflammation',
                'Limited range of motion',
                'Muscle spasms or weakness',
                'Radiating or referred pain',
                'Duration of symptoms',
                'Aggravating or relieving factors',
              ].map(tip => (
                <p key={tip} className="text-xs text-muted-foreground">• {tip}</p>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Button
        type="submit"
        disabled={isPending}
        size="lg"
        className="w-full bg-clinic-primary hover:bg-clinic-secondary text-white font-semibold h-14 text-base shadow-md"
      >
        {isPending ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Generating AI Prescription...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5 mr-2" />
            Generate Full Prescription
          </>
        )}
      </Button>
    </form>
  );
}
