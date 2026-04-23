import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardView from "@/components/DashboardView";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardView />
    </ProtectedRoute>
  );
}
