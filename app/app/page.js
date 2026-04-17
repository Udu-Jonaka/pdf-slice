import InputWorkspace from "../../components/InputWorkspace";
import "../../styles/appWorkspace.css";

export default function AppWorkspace() {
  return (
    <div className="app-workspace-container">
      <h2>Workspace</h2>
      <p className="app-workspace-subtitle">
        Upload a PDF or paste raw text to get started.
      </p>
      <InputWorkspace />
    </div>
  );
}
