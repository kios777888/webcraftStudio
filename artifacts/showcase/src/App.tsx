import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { LanguageProvider } from "@/lib/i18n";

import Portfolio from "@/pages/portfolio";
import Hotel from "@/pages/hotel";
import Clothing from "@/pages/clothing";
import Restaurant from "@/pages/restaurant";
import Perfume from "@/pages/perfume";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route path="/hotel" component={Hotel} />
      <Route path="/clothing" component={Clothing} />
      <Route path="/restaurant" component={Restaurant} />
      <Route path="/perfume" component={Perfume} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;