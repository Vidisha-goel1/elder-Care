import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { fetchHealthRecords, fetchResidents } from '../api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Health = () => {
  const [records, setRecords] = useState([]);
  const [residents, setResidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchHealthRecords(), fetchResidents()]).then(([healthData, resData]) => {
      setRecords(healthData);
      setResidents(resData);
      setIsLoading(false);
    });
  }, []);

  const getResidentName = (id) => residents.find(r => r.id === id)?.name || 'Unknown';

  // Format data for the chart (Sugar level trend)
  const chartData = records.map(r => ({
    name: getResidentName(r.residentId),
    date: r.date,
    sugarLevel: parseInt(r.sugarLevel),
    bpSystolic: parseInt(r.bloodPressure.split('/')[0])
  }));

  // Analyze Medical Conditions across all residents
  const conditionCounts = {};
  residents.forEach(r => {
    r.medicalConditions.forEach(cond => {
      if (cond !== 'None') {
        conditionCounts[cond] = (conditionCounts[cond] || 0) + 1;
      }
    });
  });
  
  const conditionData = Object.entries(conditionCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5); // Top 5
    
  const COLORS = ['#232F3E', '#FF9900', '#10B981', '#EF4444', '#8B5CF6'];

  if (isLoading) return <div className="p-8 text-center text-secondary">Loading health records...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <h1 style={{ marginBottom: 0 }}>Health Dashboard</h1>
        <button className="btn btn-primary">
          <Plus size={18} /> Record Vitals
        </button>
      </div>

      <div className="grid-cards mb-8" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card">
          <h2 className="mb-4">Vitals Trend Overview</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={chartData.slice(0, 20)} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis yAxisId="left" tick={{fontSize: 12}} />
                <YAxis yAxisId="right" orientation="right" tick={{fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="sugarLevel" name="Sugar Level" stroke="#F59E0B" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                <Line yAxisId="right" type="monotone" dataKey="bpSystolic" name="BP Systolic" stroke="#EF4444" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2 className="mb-4 text-secondary text-lg">Top Medical Conditions</h2>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={conditionData} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={5} dataKey="value" label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} style={{fontSize: 10}}>
                  {conditionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <h2 className="mb-4">Recent Health Records & Doctor Visits</h2>
      <div className="table-container animate-fade-in">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Resident</th>
              <th>Vitals</th>
              <th>Doctor Visits</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {records.map(record => (
              <tr key={record.id}>
                <td className="text-sm font-semibold">{record.date}</td>
                <td>{getResidentName(record.residentId)}</td>
                <td>
                  <div className="flex flex-col gap-1">
                    <span className={`badge ${parseInt(record.bloodPressure.split('/')[0]) > 130 ? 'badge-danger' : 'badge-secondary'}`}>
                      BP: {record.bloodPressure}
                    </span>
                    <span className={`badge ${parseInt(record.sugarLevel) > 130 ? 'badge-warning' : 'badge-secondary'}`}>
                      Sugar: {record.sugarLevel}
                    </span>
                    <span className="badge badge-primary">HR: {record.heartRate} bpm</span>
                  </div>
                </td>
                <td className="text-sm font-semibold">{record.doctorVisits || 'None'}</td>
                <td className="text-sm text-secondary">{record.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Health;
