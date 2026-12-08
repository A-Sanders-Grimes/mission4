import { useState } from "react";
import CarBuildForm from "./components/CarBuildForm";
import BuildLogList from "./components/BuildLogList";

export default function App() {
  const [loggedBuilds, setLoggedBuilds] = useState([]);

  function handleBuildCreated(newBuild) {
    setLoggedBuilds((prev) => [newBuild, ...prev]);
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>M4 · Garage Car Build &amp; Spec Registry</h1>
        <p>
          React Hook Form + Zod build validation with TanStack Query v5
          synchronization
        </p>
      </header>

      <main className="grid-layout">
        <CarBuildForm onBuildCreated={handleBuildCreated} />
        <BuildLogList loggedBuilds={loggedBuilds} />
      </main>
    </div>
  );
}