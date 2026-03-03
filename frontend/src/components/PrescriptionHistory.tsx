import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useGetAllPrescriptions } from '../hooks/useQueries';
import type { DetailedPrescription } from '../backend';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Search, Eye, Activity, AlertCircle, ClipboardX } from 'lucide-react';

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function PrescriptionHistory() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { data: prescriptions, isLoading, isError, error } = useGetAllPrescriptions();

  const filtered = (prescriptions || []).filter(
    p =>
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(search.toLowerCase())
  );

  const handleView = (prescription: DetailedPrescription) => {
    navigate({
      to: '/prescription/view',
      state: { prescription },
    });
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <AlertCircle className="w-12 h-12 text-destructive mb-3" />
        <p className="text-clinic-dark font-semibold">Failed to load prescriptions</p>
        <p className="text-sm text-muted-foreground mt-1">{(error as Error)?.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by patient name or diagnosis..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-9 border-clinic-border focus:border-clinic-primary"
        />
      </div>

      {/* Stats */}
      {!isLoading && prescriptions && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Activity className="w-4 h-4 text-clinic-primary" />
          <span>
            Showing <span className="font-semibold text-clinic-dark">{filtered.length}</span> of{' '}
            <span className="font-semibold text-clinic-dark">{prescriptions.length}</span> prescriptions
          </span>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-clinic-border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-clinic-primary/5 hover:bg-clinic-primary/5">
              <TableHead className="font-semibold text-clinic-dark">Patient Name</TableHead>
              <TableHead className="font-semibold text-clinic-dark">Age</TableHead>
              <TableHead className="font-semibold text-clinic-dark">Date</TableHead>
              <TableHead className="font-semibold text-clinic-dark hidden sm:table-cell">Diagnosis</TableHead>
              <TableHead className="font-semibold text-clinic-dark hidden md:table-cell">Sessions</TableHead>
              <TableHead className="font-semibold text-clinic-dark hidden md:table-cell">Duration</TableHead>
              <TableHead className="font-semibold text-clinic-dark text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-10" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-40" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-12" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-16">
                  <div className="flex flex-col items-center gap-2">
                    <ClipboardX className="w-10 h-10 text-muted-foreground/40" />
                    <p className="text-muted-foreground font-medium">
                      {search ? 'No prescriptions match your search' : 'No prescriptions yet'}
                    </p>
                    {!search && (
                      <p className="text-sm text-muted-foreground">
                        Create a new prescription to get started.
                      </p>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((prescription, idx) => (
                <TableRow
                  key={idx}
                  className="hover:bg-clinic-primary/5 cursor-pointer transition-colors"
                  onClick={() => handleView(prescription)}
                >
                  <TableCell className="font-medium text-clinic-dark">{prescription.patientName}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{prescription.age.toString()} yrs</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{formatDate(prescription.date)}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant="outline"
                      className="border-clinic-primary/30 text-clinic-primary bg-clinic-primary/5 text-xs font-medium"
                    >
                      {prescription.diagnosis}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {prescription.numberOfSessions.toString()} sessions
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {prescription.durationWeeks.toString()} weeks
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-clinic-primary hover:text-clinic-secondary hover:bg-clinic-primary/10"
                      onClick={e => {
                        e.stopPropagation();
                        handleView(prescription);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
