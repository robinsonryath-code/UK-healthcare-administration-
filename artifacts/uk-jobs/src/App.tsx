import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation, Link } from 'wouter';

import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Jobs from '@/pages/Jobs';
import JobDetail from '@/pages/JobDetail';
import Apply from '@/pages/Apply';
import Gallery from '@/pages/Gallery';
import AdminGallery from '@/pages/AdminGallery';
import NotFound from '@/pages/not-found';

function FloatingApplyButton() {
  const [location] = useLocation();
  if (location === '/apply') return null;
  return (
    <Link
      href="/apply"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold text-sm px-5 py-3.5 rounded-full shadow-2xl shadow-secondary/40 hover:scale-105 active:scale-95 transition-all duration-200 animate-bounce-subtle"
    >
      Apply Now →
    </Link>
  );
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/jobs" component={Jobs} />
        <Route path="/jobs/:id" component={JobDetail} />
        <Route path="/apply" component={Apply} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/admin/gallery" component={AdminGallery} />
        <Route component={NotFound} />
      </Switch>
      <FloatingApplyButton />
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
