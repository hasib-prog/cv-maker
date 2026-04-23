import ProtectedRoute from "@/components/ProtectedRoute";
import BuilderWorkspace from "@/components/BuilderWorkspace";

export default function CreateCvPage() {
  return (
    <ProtectedRoute>
      <BuilderWorkspace />
    </ProtectedRoute>
  );
}
