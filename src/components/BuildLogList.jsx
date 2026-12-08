import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBuildEntries } from "../services/buildsApi";

export default function BuildLogList({ loggedBuilds }) {
  const [simulateCorrupt, setSimulateCorrupt] = useState(false);

  const { data, isPending, isError, error, isFetching, refetch } = useQuery({
    queryKey: ["garage-builds", { simulateCorrupt }],
    queryFn: () => fetchBuildEntries({ simulateCorrupt }),
  });

  const combinedBuilds = [
    ...loggedBuilds,
    ...(Array.isArray(data) ? data : []),
  ];

  return (
    <section className="panel" aria-labelledby="build-log-heading">
      <h2 id="build-log-heading">Garage Build Log</h2>

      <div className="toolbar">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "Syncing..." : "Sync Builds"}
        </button>

        <button
          type="button"
          className="btn-secondary"
          onClick={() => setSimulateCorrupt((prev) => !prev)}
        >
          {simulateCorrupt
            ? "Restore Valid Payload"
            : "Test Corrupt API Data"}
        </button>
      </div>

      {isPending && (
        <p role="status" className="status-banner">
          Loading garage build log...
        </p>
      )}

      {isError && (
        <div role="alert" className="status-banner status-error">
          {error.message}
        </div>
      )}

      {!isPending && !isError && (
        <ul className="build-list">
          {combinedBuilds.map((entry) => (
            <li key={`${entry.id}-${entry.title}`} className="build-item">
              <h3>{entry.title}</h3>
              <p>{entry.body}</p>
              <div className="build-meta">
                <span>Build #{entry.id}</span>
                <span>Garage #{entry.userId}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}