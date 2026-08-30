import React, { useState, useEffect } from 'react';
import { Users, UserCheck, UserX } from 'lucide-react';
import { fetchVisitors } from '../api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const VisitorLog = () => {
  const [visitors, setVisitors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchVisitors().then(data => {
      setVisitors(data);
      setIsLoading(false);
    });
  }, []);

  // Process data for Chart (Visitor Traffic by Hour)
  const hourCounts = {};
  visitors.forEach(v => {
    const hour = parseInt(v.timeIn.split(':')[0]);
    hourCounts[hour] = (hourCounts[hour] || 0) + 1;
  });
  
  const chartData = Object.keys(hourCounts).sort((a,b) => a-b).map(hour => ({
    time: `${hour}:00`,
    visitors: hourCounts[hour]
  }));

  const activeVisitors = visitors.filter(v => v.status === 'In Facility').length;

  if (isLoading) return <div className="p-8 text-center text-secondary">Loading visitor logs...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <div>
          <h1 className="flex items-center gap-2" style={{ marginBottom: 0 }}>
            <Users size={32} className="text-primary" /> Visitor Log
          </h1>
          <p className="text-secondary mt-2">Track facility entry and exit records.</p>
        </div>
        <div className="flex gap-4">
          <div className="card flex items-center gap-3" style={{ padding: '0.5rem 1rem' }}>
            <UserCheck size={20} className="text-secondary-color" />
            <div>
              <div className="text-xs text-secondary font-semibold uppercase">Currently In</div>
              <div className="font-bold text-lg">{activeVisitors}</div>
            </div>
          </div>
          <div className="card flex items-center gap-3" style={{ padding: '0.5rem 1rem' }}>
            <UserX size={20} className="text-secondary" />
            <div>
              <div className="text-xs text-secondary font-semibold uppercase">Checked Out</div>
              <div className="font-bold text-lg">{visitors.length - activeVisitors}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-8">
        <h2 className="mb-4">Visitor Traffic by Hour (Check-ins)</h2>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="time" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="visitors" name="Visitors Arrived" stroke="var(--color-primary)" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="table-container animate-fade-in">
        <table className="data-table">
          <thead>
            <tr>
              <th>Visitor Name</th>
              <th>Purpose</th>
              <th>Visiting Resident</th>
              <th>Time In</th>
              <th>Time Out</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visitors.map(visitor => (
              <tr key={visitor.id}>
                <td className="font-semibold">{visitor.name}</td>
                <td><span className="badge" style={{ backgroundColor: 'var(--color-bg-main)', color: 'var(--color-text-secondary)' }}>{visitor.purpose}</span></td>
                <td>{visitor.visitingResident}</td>
                <td className="font-semibold">{visitor.timeIn}</td>
                <td className="text-secondary">{visitor.timeOut || '-'}</td>
                <td>
                  <span className={`badge ${visitor.status === 'In Facility' ? 'badge-primary' : 'badge-secondary'}`}>
                    {visitor.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <style>{`
        .text-secondary-color { color: var(--color-secondary); }
      `}</style>
    </div>
  );
};

export default VisitorLog;
