import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="text-4xl font-bold text-foreground">BabbaFly Backend</h1>
        <p className="text-muted-foreground text-lg">
          This is a backend-only project. The database and edge functions are ready.
        </p>
        <div className="bg-card border border-border rounded-lg p-6 text-left space-y-4">
          <h2 className="font-semibold text-foreground">Available Resources:</h2>
          <ul className="space-y-2 text-muted-foreground">
            <li>• <strong>Categories Table:</strong> 8 categories with icons and images</li>
            <li>• <strong>Listings Table:</strong> 1,050+ seeded listings</li>
            <li>• <strong>Edge Function:</strong> seed-listings for data generation</li>
          </ul>
        </div>
      </div>
    </div>
  </QueryClientProvider>
);

export default App;
