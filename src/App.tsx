import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/language-context";

// Layout & UI
import { Navbar } from "@/components/layout/Navbar";
import NotFound from "@/pages/not-found";

// Pages
import Landing from "@/pages/Landing";
import BinaryLesson from "@/pages/learn/Binary";
import HexLesson from "@/pages/learn/Hexadecimal";
import { OctalLesson, DecimalLesson } from "@/pages/learn/OctalAndDecimal";
import OtherBasesLesson from "@/pages/learn/OtherBases";
import OperatorsLesson from "@/pages/learn/Operators";
import ChainingLesson from "@/pages/learn/Chaining";
import PracticalUsesLesson from "@/pages/learn/PracticalUses";
import QuizFlow from "@/pages/QuizFlow";

const queryClient = new QueryClient();

// Redirect helper component
const Redirect = ({ to }: { to: string }) => {
  window.location.href = to;
  return null;
};

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Landing} />
        
        {/* Learn Routes */}
        <Route path="/learn" component={() => <Redirect to="/learn/binary" />} />
        <Route path="/learn/binary" component={BinaryLesson} />
        <Route path="/learn/hex" component={HexLesson} />
        <Route path="/learn/octal" component={OctalLesson} />
        <Route path="/learn/decimal" component={DecimalLesson} />
        <Route path="/learn/other" component={OtherBasesLesson} />
        
        <Route path="/learn/operators" component={OperatorsLesson} />
        <Route path="/learn/chaining" component={ChainingLesson} />
        <Route path="/learn/masking" component={PracticalUsesLesson} />
        <Route path="/learn/practical" component={PracticalUsesLesson} />

        {/* Quiz Routes */}
        <Route path="/quiz" component={QuizFlow} />

        <Route component={NotFound} />
      </Switch>
    </>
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
