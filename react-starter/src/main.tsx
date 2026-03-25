import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { HeroUIProvider } from "@heroui/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Theme as RadixTheme } from "@radix-ui/themes";
import "./index.css";
import "@radix-ui/themes/styles.css";

// Layout
import AppShell from "./components/layout/AppShell";

// Auth
import LoginPage from "./pages/auth/LoginPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";

// Dashboard / System
import DashboardPage from "./pages/dashboard/DashboardPage";
import NotificationsPage from "./pages/dashboard/NotificationsPage";
import MyTasksPage from "./pages/dashboard/MyTasksPage";

// Master Data
import UsersPage from "./pages/master/UsersPage";
import RolesPage from "./pages/master/RolesPage";
import CustomersPage from "./pages/master/CustomersPage";
import ProductsPage from "./pages/master/ProductsPage";
import PackagesPage from "./pages/master/PackagesPage";
import MandayRatesPage from "./pages/master/MandayRatesPage";
import WorkflowsPage from "./pages/master/WorkflowsPage";
import ItemCatalogPage from "./pages/master/ItemCatalogPage";
import CostCategoriesPage from "./pages/master/CostCategoriesPage";
import VisitTypesPage from "./pages/master/VisitTypesPage";
import DocRunningRulesPage from "./pages/master/DocRunningRulesPage";

// Projects
import ProjectListPage from "./pages/projects/ProjectListPage";
import ProjectCreatePage from "./pages/projects/ProjectCreatePage";
import ProjectDetailPage from "./pages/projects/ProjectDetailPage";

// Site Visits
import SiteVisitListPage from "./pages/visits/SiteVisitListPage";
import SiteVisitCreatePage from "./pages/visits/SiteVisitCreatePage";
import SiteVisitDetailPage from "./pages/visits/SiteVisitDetailPage";

// Revisit
import RevisitManagementPage from "./pages/revisit/RevisitManagementPage";

// Activation
import ActivationListPage from "./pages/activation/ActivationListPage";
import ActivationCreatePage from "./pages/activation/ActivationCreatePage";

// Donation
import DonationListPage from "./pages/donation/DonationListPage";
import DonationCreatePage from "./pages/donation/DonationCreatePage";

// Handover
import HandoverListPage from "./pages/handover/HandoverListPage";

// Cost & Finance
import ExpenseListPage from "./pages/cost/ExpenseListPage";
import CostSummaryPage from "./pages/cost/CostSummaryPage";
import GuaranteePage from "./pages/cost/GuaranteePage";

// Governance
import GovernanceDashboardPage from "./pages/governance/GovernanceDashboardPage";
import ViolationLogPage from "./pages/governance/ViolationLogPage";
import AuditLogPage from "./pages/governance/AuditLogPage";

// Reports
import ReportsPage from "./pages/reports/ReportsPage";

// MUI theme
const muiTheme = createTheme({
  typography: {
    fontFamily: '"Google Sans", "Google Sans Text", "Noto Sans Thai", system-ui, sans-serif',
  },
  palette: {
    primary: { main: "#0284C7" },
    secondary: { main: "#0D9488" },
    error: { main: "#BE123C" },
    warning: { main: "#F59E0B" },
  },
});

/** Wrap page in AppShell layout */
function Layout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename="/enterprise">
      <HeroUIProvider>
        <ThemeProvider theme={muiTheme}>
          <RadixTheme accentColor="blue" radius="medium">
            <Routes>
              {/* Auth (no layout) */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />

              {/* Redirect root to dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              {/* Dashboard / System */}
              <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
              <Route path="/notifications" element={<Layout><NotificationsPage /></Layout>} />
              <Route path="/tasks" element={<Layout><MyTasksPage /></Layout>} />

              {/* Master Data */}
              <Route path="/master/users" element={<Layout><UsersPage /></Layout>} />
              <Route path="/master/roles" element={<Layout><RolesPage /></Layout>} />
              <Route path="/master/customers" element={<Layout><CustomersPage /></Layout>} />
              <Route path="/master/products" element={<Layout><ProductsPage /></Layout>} />
              <Route path="/master/packages" element={<Layout><PackagesPage /></Layout>} />
              <Route path="/master/manday-rates" element={<Layout><MandayRatesPage /></Layout>} />
              <Route path="/master/workflows" element={<Layout><WorkflowsPage /></Layout>} />
              <Route path="/master/items" element={<Layout><ItemCatalogPage /></Layout>} />
              <Route path="/master/cost-categories" element={<Layout><CostCategoriesPage /></Layout>} />
              <Route path="/master/visit-types" element={<Layout><VisitTypesPage /></Layout>} />
              <Route path="/master/doc-rules" element={<Layout><DocRunningRulesPage /></Layout>} />

              {/* Projects */}
              <Route path="/projects" element={<Layout><ProjectListPage /></Layout>} />
              <Route path="/projects/create" element={<Layout><ProjectCreatePage /></Layout>} />
              <Route path="/projects/:id" element={<Layout><ProjectDetailPage /></Layout>} />

              {/* Site Visits */}
              <Route path="/visits" element={<Layout><SiteVisitListPage /></Layout>} />
              <Route path="/visits/create" element={<Layout><SiteVisitCreatePage /></Layout>} />
              <Route path="/visits/:id" element={<Layout><SiteVisitDetailPage /></Layout>} />

              {/* Revisit */}
              <Route path="/revisit" element={<Layout><RevisitManagementPage /></Layout>} />

              {/* Activation */}
              <Route path="/activation" element={<Layout><ActivationListPage /></Layout>} />
              <Route path="/activation/create" element={<Layout><ActivationCreatePage /></Layout>} />

              {/* Donation */}
              <Route path="/donation" element={<Layout><DonationListPage /></Layout>} />
              <Route path="/donation/create" element={<Layout><DonationCreatePage /></Layout>} />

              {/* Handover */}
              <Route path="/handover" element={<Layout><HandoverListPage /></Layout>} />

              {/* Cost & Finance */}
              <Route path="/expenses" element={<Layout><ExpenseListPage /></Layout>} />
              <Route path="/expenses/summary" element={<Layout><CostSummaryPage /></Layout>} />
              <Route path="/guarantee" element={<Layout><GuaranteePage /></Layout>} />

              {/* Governance */}
              <Route path="/governance" element={<Layout><GovernanceDashboardPage /></Layout>} />
              <Route path="/governance/violations" element={<Layout><ViolationLogPage /></Layout>} />
              <Route path="/governance/audit" element={<Layout><AuditLogPage /></Layout>} />

              {/* Reports */}
              <Route path="/reports" element={<Layout><ReportsPage /></Layout>} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </RadixTheme>
        </ThemeProvider>
      </HeroUIProvider>
    </BrowserRouter>
  </StrictMode>
);
