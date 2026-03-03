import { Link } from '@tanstack/react-router';
import { PlusCircle, ClipboardList, Activity, Users, Award, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const features = [
    {
      icon: Activity,
      title: 'AI-Powered Prescriptions',
      description: 'Generate comprehensive physiotherapy prescriptions instantly based on patient symptoms and conditions.',
    },
    {
      icon: Users,
      title: 'Patient Management',
      description: 'Maintain a complete history of all patient prescriptions with easy search and retrieval.',
    },
    {
      icon: Award,
      title: 'Evidence-Based Protocols',
      description: 'Treatment plans based on established physiotherapy protocols for 10+ common conditions.',
    },
    {
      icon: Clock,
      title: 'Session Planning',
      description: 'Automatic session frequency, duration, and modality recommendations for each condition.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-clinic-primary via-clinic-secondary to-clinic-dark">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/assets/generated/clinic-hero-banner.dim_1200x400.png"
            alt="Pammit Healthcare Clinic"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Activity className="w-4 h-4 text-clinic-accent" />
              <span className="text-sm text-white/90 font-medium">Physiotherapy Prescription System</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Pammit Healthcare
              <span className="block text-clinic-accent">Physiotherapy Clinic</span>
            </h1>
            <p className="text-lg text-white/80 mb-3 font-medium">Paprola, Himachal Pradesh</p>
            <p className="text-base text-white/70 mb-10 max-w-xl leading-relaxed">
              Generate evidence-based physiotherapy prescriptions instantly. Enter patient symptoms and receive a complete treatment plan with modalities, session schedule, and duration recommendations.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/new-prescription">
                <Button size="lg" className="bg-white text-clinic-primary hover:bg-clinic-light font-semibold shadow-lg">
                  <PlusCircle className="w-5 h-5 mr-2" />
                  New Prescription
                </Button>
              </Link>
              <Link to="/history">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 hover:text-white">
                  <ClipboardList className="w-5 h-5 mr-2" />
                  View History
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="oklch(0.97 0.005 180)" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-clinic-bg py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-clinic-dark mb-3">
              Streamline Your Clinical Workflow
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Designed specifically for physiotherapy clinics to generate accurate, professional prescriptions in seconds.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="border-clinic-border hover:shadow-md transition-shadow bg-white">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-clinic-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-clinic-primary" />
                  </div>
                  <h3 className="font-semibold text-clinic-dark mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-t border-clinic-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-clinic-primary/5 to-clinic-secondary/10 rounded-2xl p-8 border border-clinic-border">
            <div>
              <h3 className="text-xl font-bold text-clinic-dark mb-1">Ready to create a prescription?</h3>
              <p className="text-muted-foreground text-sm">Fill in patient details and symptoms to generate a complete treatment plan.</p>
            </div>
            <Link to="/new-prescription">
              <Button size="lg" className="bg-clinic-primary hover:bg-clinic-secondary text-white font-semibold whitespace-nowrap">
                <PlusCircle className="w-5 h-5 mr-2" />
                Start New Prescription
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
