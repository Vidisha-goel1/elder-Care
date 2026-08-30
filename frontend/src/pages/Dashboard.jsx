import React from 'react';
import { Users, Pill, Calendar, HeartPulse } from 'lucide-react';
import { residents, medicines, activities } from '../data/mockData';

const Dashboard = () => {
  const stats = [
    { label: 'Total Residents', value: residents.length, icon: Users, color: 'primary' },
    { label: 'Medicines Scheduled', value: medicines.length, icon: Pill, color: 'warning' },
    { label: 'Upcoming Activities', value: activities.length, icon: Calendar, color: 'secondary' },
    { label: 'Health Alerts', value: 1, icon: HeartPulse, color: 'danger' },
  ];

  return (
    <div>
      <h1 className="mb-8">Dashboard Overview</h1>
      
      <div className="grid-cards mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="card flex items-center gap-4">
            <div className={`icon-container bg-${stat.color}-light text-${stat.color}`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-sm text-secondary">{stat.label}</p>
              <h2 style={{ marginBottom: 0 }}>{stat.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-6 mb-8 flex-col-mobile">
        <div className="card flex-2">
          <h3 className="mb-4">Today's Activities</h3>
          {activities.length > 0 ? (
            <div className="flex flex-col gap-4">
              {activities.map(act => (
                <div key={act.id} className="activity-item">
                  <div className="activity-time">{act.time}</div>
                  <div className="activity-details">
                    <h4>{act.title}</h4>
                    <p>{act.location}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No activities scheduled for today.</p>
          )}
        </div>
        
        <div className="card flex-1">
          <h3 className="mb-4 text-danger">Critical Alerts</h3>
          <div className="alert-item">
            <HeartPulse size={20} className="text-danger" />
            <div>
              <p className="font-semibold">Robert Miller</p>
              <p className="text-sm">Elevated Sugar Level (145)</p>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }
        .icon-container {
          padding: 1rem;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .bg-primary-light { background: var(--color-primary-light); }
        .text-primary { color: var(--color-primary); }
        .bg-warning-light { background: var(--color-warning-light); }
        .text-warning { color: var(--color-warning); }
        .bg-secondary-light { background: var(--color-secondary-light); }
        .text-secondary { color: var(--color-secondary); }
        .bg-danger-light { background: var(--color-danger-light); }
        .text-danger { color: var(--color-danger); }
        
        .text-sm { font-size: 0.875rem; }
        .font-semibold { font-weight: 600; }
        
        .flex-2 { flex: 2; }
        .flex-1 { flex: 1; }
        
        .activity-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: var(--color-bg-main);
          border-radius: var(--radius-md);
          border-left: 4px solid var(--color-secondary);
        }
        .activity-time {
          font-weight: 600;
          color: var(--color-text-secondary);
          min-width: 80px;
        }
        .activity-details h4 {
          margin: 0 0 0.25rem 0;
          font-size: 1rem;
        }
        .activity-details p {
          margin: 0;
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }
        
        .alert-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: var(--color-danger-light);
          border-radius: var(--radius-md);
          align-items: center;
        }
        .alert-item p { margin: 0; }
        
        @media (max-width: 768px) {
          .flex-col-mobile { flex-direction: column; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
