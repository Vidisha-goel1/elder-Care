import React from 'react';
import { AlertTriangle, PhoneCall, Hospital } from 'lucide-react';
import { residents } from '../data/mockData';

const Emergency = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <div>
          <h1 className="text-danger" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={32} /> Emergency Hub
          </h1>
          <p className="text-secondary mt-2">Quick access to critical information</p>
        </div>
        <button className="btn btn-primary" style={{ backgroundColor: 'var(--color-danger)' }}>
          <PhoneCall size={18} /> Call Ambulance (911)
        </button>
      </div>

      <div className="grid-cards mb-8">
        <div className="card emergency-contact-card">
          <div className="flex items-center gap-4 mb-4">
            <div className="icon-wrapper bg-danger-light text-danger">
              <Hospital size={24} />
            </div>
            <div>
              <h3 className="mb-1">City General Hospital</h3>
              <p className="text-sm text-secondary">Nearest Facility (2.5 miles)</p>
            </div>
          </div>
          <div className="text-lg font-semibold mb-2">+1 (555) 911-0000</div>
          <button className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }}>
            Get Directions
          </button>
        </div>
        
        <div className="card emergency-contact-card">
          <div className="flex items-center gap-4 mb-4">
            <div className="icon-wrapper bg-warning-light text-warning">
              <PhoneCall size={24} />
            </div>
            <div>
              <h3 className="mb-1">On-Call Doctor</h3>
              <p className="text-sm text-secondary">Dr. Sarah Jenkins</p>
            </div>
          </div>
          <div className="text-lg font-semibold mb-2">+1 (555) 888-1234</div>
          <button className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--color-warning)', color: 'var(--color-warning)' }}>
            Call Now
          </button>
        </div>
        <div className="card emergency-contact-card">
          <div className="flex items-center gap-4 mb-4">
            <div className="icon-wrapper bg-primary-light text-primary">
              <PhoneCall size={24} />
            </div>
            <div>
              <h3 className="mb-1">NGO Administration</h3>
              <p className="text-sm text-secondary">General & Support Desk</p>
            </div>
          </div>
          <div className="text-lg font-semibold mb-2">+1 (555) 123-9999</div>
          <button className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>
            Contact Admin
          </button>
        </div>
      </div>

      <h2 className="mb-4">Resident Critical Information</h2>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Resident</th>
              <th>Blood Group</th>
              <th>Severe Allergies</th>
              <th>Emergency Contact</th>
            </tr>
          </thead>
          <tbody>
            {residents.map(resident => (
              <tr key={resident.id}>
                <td className="font-semibold">{resident.name} <br/> <span className="text-sm text-secondary">Room: {resident.room}</span></td>
                <td><span className="badge badge-danger">{resident.bloodGroup}</span></td>
                <td>
                  {resident.allergies.map(allergy => (
                    <span key={allergy} className="text-sm text-danger font-semibold mr-2">{allergy}</span>
                  ))}
                </td>
                <td>
                  <div>{resident.emergencyContact.name} ({resident.emergencyContact.relation})</div>
                  <div className="font-semibold">{resident.emergencyContact.phone}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .text-danger { color: var(--color-danger); }
        .text-warning { color: var(--color-warning); }
        .bg-danger-light { background-color: var(--color-danger-light); }
        .bg-warning-light { background-color: var(--color-warning-light); }
        .text-lg { font-size: 1.125rem; }
        .mr-2 { margin-right: 0.5rem; }
        
        .emergency-contact-card {
          border: 1px solid var(--color-border);
        }
      `}</style>
    </div>
  );
};

export default Emergency;
