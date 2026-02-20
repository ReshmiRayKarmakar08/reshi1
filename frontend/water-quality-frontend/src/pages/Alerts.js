import React, { useEffect, useState } from "react";

const Alerts = () => {
  const [alertData, setAlertData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/alerts")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("ALERTS FROM BACKEND:", data);
        // Handle different response formats
        if (Array.isArray(data)) {
          setAlertData(data);
        } else if (data && data.alerts) {
          setAlertData(data.alerts);
        } else {
          setAlertData([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching alerts:", err);
        setError("Failed to load alerts. Please try again later.");
        setLoading(false);
      });
  }, []);

  // Function to get badge class based on alert type
  const getBadgeClass = (type) => {
    switch(type?.toLowerCase()) {
      case 'boil_notice':
        return 'badge-warning';
      case 'outage':
        return 'badge-danger';
      case 'contamination':
        return 'badge-error';
      default:
        return 'badge-info';
    }
  };

  // Function to format date nicely
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).replace(/,/g, '');
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="content-area">
          <div className="loading-spinner">
            <p>Loading alerts...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="content-area">
          <div className="error-message">
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="content-area">
        <div className="alerts-header">
          <h2 className="alerts-title">System Alerts</h2>
          <span className="alerts-count">{alertData.length} Total</span>
        </div>

        <div className="alerts-card">
          {alertData.length === 0 ? (
            <div className="no-alerts-message">
              <p>No alerts available</p>
            </div>
          ) : (
            <table className="alerts-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Message</th>
                  <th>Location</th>
                  <th>Issued At</th>
                </tr>
              </thead>
              <tbody>
                {alertData.map((alert) => (
                  <tr key={alert.id} className="alert-row">
                    <td className="alert-id">{alert.id}</td>
                    <td>
                      <span className={`badge ${getBadgeClass(alert.type)}`}>
                        {alert.type?.replace('_', ' ') || 'Unknown'}
                      </span>
                    </td>
                    <td className="alert-message">{alert.message}</td>
                    <td className="alert-location">{alert.location}</td>
                    <td className="alert-date">
                      {alert.issued_at ? formatDate(alert.issued_at) : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Alerts;