import ProtectedRoute from "@/components/ProtectedRoute";
import BuilderWorkspace from "@/components/BuilderWorkspace";

export default function EditCvPage({ params }) {
  return (
    <ProtectedRoute>
      <BuilderWorkspace cvId={params.id} />
    </ProtectedRoute>
  );
}
