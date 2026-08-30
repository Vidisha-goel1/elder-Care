import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar as CalendarIcon, UserPlus, Star, Clock } from 'lucide-react';
import { fetchVolunteers, fetchActivities } from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const Volunteers = () => {
  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {
    fetchVolunteers().then(setVolunteers);
  }, []);

  const roleCounts = {};
  volunteers.forEach(v => roleCounts[v.role] = (roleCounts[v.role] || 0) + v.volunteerHours);
  const roleData = Object.entries(roleCounts).map(([name, hours]) => ({ name, hours }));

  return (
    <div>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <h1 style={{ marginBottom: 0 }}>Volunteer Management</h1>
        <button className="btn btn-primary">
          <UserPlus size={18} /> Add Volunteer
        </button>
      </div>

      <div className="card mb-8">
        <h3 className="mb-4 text-secondary">Total Volunteer Hours by Role</h3>
        <div style={{ height: 200, width: '100%' }}>
          <ResponsiveContainer>
            <BarChart data={roleData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
              <XAxis dataKey="name" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} />
              <Bar dataKey="hours" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-cards">
        {volunteers.map(volunteer => (
          <div key={volunteer.id} className="card volunteer-card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="mb-1">{volunteer.name}</h3>
                <span className={`badge ${volunteer.status === 'Active' ? 'badge-secondary' : 'badge-danger'}`}>
                  {volunteer.status}
                </span>
              </div>
              <div className="text-right">
                <div className="text-xs text-secondary font-semibold uppercase tracking-wide">Hours</div>
                <div className="text-lg font-bold text-primary">{volunteer.volunteerHours}</div>
              </div>
            </div>
            
            <div className="text-sm text-secondary mb-4">
              <strong>Role:</strong> {volunteer.role}
            </div>

            <div className="contact-info flex flex-col gap-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone size={14} className="text-primary" /> {volunteer.phone}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail size={14} className="text-primary" /> {volunteer.email}
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Star size={14} className="text-warning mt-1" style={{ flexShrink: 0 }} /> 
                <span><strong>Skills:</strong> {volunteer.skills?.join(', ')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CalendarIcon size={14} className="text-secondary" /> 
                <span><strong>Assigned:</strong> {volunteer.assignedActivity || 'None'}</span>
              </div>
            </div>

            <div className="flex gap-1 flex-wrap mt-auto">
              {volunteer.availability.map((day, idx) => (
                <span key={idx} className="badge" style={{ backgroundColor: 'var(--color-bg-main)', color: 'var(--color-text-secondary)', fontSize: '0.65rem' }}>
                  {day}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
        .volunteer-card { border-top: 4px solid var(--color-primary); display: flex; flex-direction: column; }
        .text-xs { font-size: 0.75rem; }
        .tracking-wide { letter-spacing: 0.05em; }
        .text-lg { font-size: 1.125rem; }
        .text-warning { color: var(--color-warning); }
        .mt-1 { margin-top: 0.25rem; }
        .mt-auto { margin-top: auto; }
      `}</style>
    </div>
  );
};

export const Activities = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    fetchActivities().then(setActivities);
  }, []);

  const categoryCounts = {};
  activities.forEach(a => categoryCounts[a.category] = (categoryCounts[a.category] || 0) + 1);
  const categoryData = Object.entries(categoryCounts).map(([name, count]) => ({ name, count }));

  return (
    <div style={{ marginTop: '4rem' }}>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <h1 style={{ marginBottom: 0 }}>Activities & Events</h1>
        <button className="btn btn-primary">
          <CalendarIcon size={18} /> New Activity
        </button>
      </div>

      <div className="card mb-8">
        <h3 className="mb-4 text-secondary">Events by Category</h3>
        <div style={{ height: 200, width: '100%' }}>
          <ResponsiveContainer>
            <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 40 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tick={{fontSize: 12}} width={120} />
              <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} />
              <Bar dataKey="count" fill="var(--color-secondary)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="activities-grid">
        {activities.map(activity => (
          <div key={activity.id} className="card activity-card">
            <div className="flex justify-between items-start mb-4">
              <div className="date-block bg-primary-light text-primary">
                <div className="text-lg font-bold">{activity.date.split('-')[2]}</div>
                <div className="text-xs font-semibold uppercase">Oct</div>
              </div>
              <span className="badge badge-warning">{activity.category}</span>
            </div>
            
            <h3 className="mb-2">{activity.title}</h3>
            <p className="text-sm text-secondary mb-4 line-clamp-2">{activity.description}</p>
            
            <div className="flex flex-col gap-2 text-sm mt-auto border-t pt-4" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-secondary" /> {activity.time}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-secondary font-semibold">Location:</span> {activity.location}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-secondary font-semibold">Organizer:</span> {activity.organizer}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .activities-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
        .activity-card { display: flex; flex-direction: column; }
        .date-block { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 50px; height: 50px; border-radius: var(--radius-md); }
        .border-t { border-top: 1px solid; }
        .pt-4 { padding-top: 1rem; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        
        @media (max-width: 768px) { .flex-col-mobile { flex-direction: column; align-items: flex-start; } }
      `}</style>
    </div>
  );
};
