import { useEffect, useState } from "react";
import "./App.css";

interface Device {
  id: number;
  mac_address: string;
  name: string;
  type: string;
  ip_address: string;
  location: string;
  status: string;
  created_at: string;
  updated_at: string;
}

function App() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/devices")
      .then((res) => res.json())
      .then((data) => {
        setDevices(data.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch devices");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <div className="header-row">
        <h1>IoT Device Manager</h1>
      </div>

      <div className="table-container">
        <table className="device-table">
          <thead>
            <tr>
              <th>Device Id</th>
              <th>Status</th>
              <th>Name</th>
              <th>Type</th>
              <th>MAC Address</th>
              <th>IP Address</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device) => (
              <tr key={device.id}>
                <td className="device-id-cell">Device {device.id}</td>
                <td>
                  <span
                    className={`status-pill ${device.status.toLowerCase()}`}
                  >
                    {device.status}
                  </span>
                </td>
                <td className="secondary-text">{device.name}</td>
                <td className="secondary-text">{device.type}</td>
                <td className="secondary-text">{device.mac_address}</td>
                <td className="secondary-text">{device.ip_address}</td>
                <td className="secondary-text">{device.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
