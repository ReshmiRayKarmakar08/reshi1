import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

const Charts = () => {
  const [stations, setStations] = useState([]);
  const [selectedStation, setSelectedStation] = useState("");
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 Fetch stations list
  useEffect(() => {
    const fetchStations = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://127.0.0.1:8000/cpcb/stations");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Stations data:', data);
        
        // Handle different possible response formats
        if (Array.isArray(data)) {
          setStations(data);
        } else if (data && typeof data === 'object') {
          setStations(Object.values(data));
        } else {
          setStations([]);
        }
        setError(null);
      } catch (err) {
        console.error('Error fetching stations:', err);
        setError('Failed to load stations. Please check if the server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, []);

  // 🔹 Fetch readings when station changes
  useEffect(() => {
    if (!selectedStation) {
      setHistoryData([]);
      return;
    }

    const fetchReadings = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://127.0.0.1:8000/cpcb/readings");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Readings data:', data);
        console.log('Selected station:', selectedStation);
        
        // Filter readings for selected station
        const filtered = Array.isArray(data) 
          ? data.filter(r => r.station_name === selectedStation)
          : [];
        
        console.log('Filtered data:', filtered);
        
        // Format the data for the chart
        const formattedData = filtered.map(reading => ({
          ...reading,
          // Format time if needed
          time: reading.time || reading.timestamp || new Date().toLocaleTimeString(),
          // Ensure numeric values
          ph: parseFloat(reading.ph) || 0,
          turbidity: parseFloat(reading.turbidity) || 0,
          do: parseFloat(reading.do) || 0
        }));
        
        setHistoryData(formattedData);
        setError(null);
      } catch (err) {
        console.error('Error fetching readings:', err);
        setError('Failed to load readings. Please check if the server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchReadings();
  }, [selectedStation]);

  // Latest reading for radar chart
  const latest = historyData.length > 0 ? historyData[historyData.length - 1] : null;

  const radarData = latest
    ? [
        { subject: "pH", A: latest.ph || 0, fullMark: 14 },
        { subject: "DO", A: latest.do || 0, fullMark: 10 },
        { subject: "Turbidity", A: latest.turbidity || 0, fullMark: 10 },
      ]
    : [];

  // Loading state
  if (loading && !stations.length) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px',
        fontSize: '18px',
        color: '#666'
      }}>
        Loading...
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px',
        fontSize: '18px',
        color: '#dc3545',
        textAlign: 'center',
        padding: '20px'
      }}>
        {error}
      </div>
    );
  }

  return (
    <div style={{ width: "100%", padding: "20px", fontFamily: 'Arial, sans-serif' }}>
      {/* 🔹 Station Dropdown */}
      <div style={{ marginBottom: "30px" }}>
        <label htmlFor="station-select" style={{ marginRight: '10px', fontWeight: 'bold' }}>
          Select Station:
        </label>
        <select
          id="station-select"
          onChange={(e) => setSelectedStation(e.target.value)}
          value={selectedStation}
          style={{
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            fontSize: '14px',
            minWidth: '250px'
          }}
        >
          <option value="">-- Choose a station --</option>
          {stations.map((station) => (
            <option
              key={station.station_code || station.id || Math.random()}
              value={station.station_name}
            >
              {station.station_name}
            </option>
          ))}
        </select>
      </div>

      {!selectedStation ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '50px', 
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          color: '#666'
        }}>
          Please select a station to view the charts
        </div>
      ) : (
        <>
          {loading && (
            <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
              Loading readings...
            </div>
          )}

          {!loading && historyData.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '30px', 
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              marginBottom: '20px',
              color: '#666'
            }}>
              No readings available for this station
            </div>
          )}

          <div
            className="charts-wrapper"
            style={{ 
              display: "flex", 
              gap: "20px", 
              width: "100%",
              flexWrap: "wrap"
            }}
          >
            {/* 🔹 Line Chart */}
            <div
              className="glass-card"
              style={{ 
                flex: "2 1 500px", 
                minHeight: "450px",
                backgroundColor: "white",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                padding: "20px"
              }}
            >
              <h4 style={{ marginBottom: "20px", color: "#333" }}>
                {selectedStation} - Parameter History
                {historyData.length > 0 && ` (${historyData.length} records)`}
              </h4>

              <ResponsiveContainer width="100%" height={350}>
                <LineChart 
                  data={historyData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="time" 
                    tick={{ fontSize: 12 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white',
                      border: '1px solid #ccc',
                      borderRadius: '4px'
                    }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '10px' }} />

                  <Line 
                    type="monotone" 
                    dataKey="ph" 
                    stroke="#0081ff" 
                    name="pH"
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="turbidity" 
                    stroke="#ff4b5c" 
                    name="Turbidity"
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="do" 
                    stroke="#05cd99" 
                    name="DO"
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* 🔹 Radar Chart */}
            <div
              className="glass-card"
              style={{ 
                flex: "1 1 300px", 
                minHeight: "450px",
                backgroundColor: "white",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                padding: "20px"
              }}
            >
              <h4 style={{ marginBottom: "20px", color: "#333" }}>
                Current Quality Snapshot
                {latest && ` (Latest Reading)`}
              </h4>

              {radarData.length > 0 ? (
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e0e0e0" />
                    <PolarAngleAxis 
                      dataKey="subject" 
                      tick={{ fontSize: 12, fill: '#666' }}
                    />
                    <PolarRadiusAxis 
                      angle={30} 
                      domain={[0, 'auto']}
                      tick={{ fontSize: 10 }}
                    />
                    <Radar
                      name="Readings"
                      dataKey="A"
                      stroke="#0081ff"
                      fill="#0081ff"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ 
                  height: '350px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#999',
                  fontStyle: 'italic'
                }}>
                  No current data available
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Charts;