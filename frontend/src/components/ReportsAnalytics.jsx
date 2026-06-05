import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "../api";
import "../components/shared.css";

export default function ReportsAnalytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.analytics().then(setData);
  }, []);

  if (!data) return <p>Loading analytics...</p>;

  const { summary, topBandwidth } = data;

  return (
    <div>
      <div className="page-header">
        <h2>Reports & Analytics</h2>
        <p>
          Lab network summary and usage trends across all connected workstations
        </p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="label">Total Workstations</div>
          <div className="value">{summary.totalWorkstations}</div>
        </div>
        <div className="stat-card">
          <div className="label">Online</div>
          <div className="value">{summary.online}</div>
        </div>
        <div className="stat-card">
          <div className="label">Offline</div>
          <div className="value">{summary.offline}</div>
        </div>
        <div className="stat-card">
          <div className="label">Blocked</div>
          <div className="value">{summary.blocked}</div>
        </div>
        <div className="stat-card">
          <div className="label">Restricted Sites</div>
          <div className="value gold">{summary.restrictedSites}</div>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: "1.5rem" }}>
        <div className="panel-title">Top Bandwidth Users</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Computer</th>
              <th>IP</th>
              <th>Bandwidth</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {topBandwidth.map((pc) => (
              <tr key={pc.mac}>
                <td>{pc.name}</td>
                <td>{pc.ip}</td>
                <td>{pc.bandwidth}</td>
                <td>
                  <span className={`status-badge ${pc.status}`}>
                    {pc.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
