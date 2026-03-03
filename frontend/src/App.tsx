import { RouterProvider, createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { Toaster } from '@/components/ui/sonner';
import Layout from './components/Layout';
import Home from './pages/Home';
import NewPrescription from './pages/NewPrescription';
import PrescriptionView from './pages/PrescriptionView';
import HistoryPage from './pages/HistoryPage';
import type { DetailedPrescription } from './backend';

// Extend TanStack Router's HistoryState to allow passing prescription data via navigate state
declare module '@tanstack/react-router' {
  interface HistoryState {
    prescription?: DetailedPrescription;
    patientDetails?: {
      symptoms: string;
    };
  }
}

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Layout>
        <Outlet />
      </Layout>
      <Toaster />
    </>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const newPrescriptionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/new-prescription',
  component: NewPrescription,
});

const prescriptionViewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/prescription/view',
  component: PrescriptionView,
});

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/history',
  component: HistoryPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  newPrescriptionRoute,
  prescriptionViewRoute,
  historyRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
