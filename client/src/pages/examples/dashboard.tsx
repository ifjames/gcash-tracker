import DashboardPage from "../dashboard";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardPageExample() {
  return (
    <SidebarProvider>
      <div className="p-6">
        <DashboardPage />
      </div>
    </SidebarProvider>
  );
}
