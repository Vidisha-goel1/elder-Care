import React, { useState, useEffect } from 'react';
import { Pill, Check, Clock, Plus, X } from 'lucide-react';
import { fetchMedicines, fetchResidents, addMedicine } from '../api';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';

const Medicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [residents, setResidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [takenStatus, setTakenStatus] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMed, setNewMed] = useState({ residentId: '', medicineName: '', dosage: '', frequency: 'Once daily', time: '', instructions: '' });

  useEffect(() => {
    Promise.all([fetchMedicines(), fetchResidents()]).then(([medData, resData]) => {
      setMedicines(medData);
      setResidents(resData);
      setIsLoading(false);
    });
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await addMedicine(newMed);
    setIsModalOpen(false);
    const updatedData = await fetchMedicines();
    setMedicines(updatedData);
  };

  const getResidentName = (id) => {
    const res = residents.find(r => r.id === id);
    return res ? res.name : 'Unknown';
  };

  const toggleStatus = (medId) => {
    setTakenStatus(prev => ({ ...prev, [medId]: !prev[medId] }));
  };

  // Analytics Data
  const takenCount = Object.values(takenStatus).filter(v => v).length;
  const pendingCount = medicines.length - takenCount;
  
  const statusData = [
    { name: 'Taken', value: takenCount },
    { name: 'Pending', value: pendingCount }
  ];
  const STATUS_COLORS = ['#10B981', '#FF9900']; // Green for taken, Orange for pending

  // Top 5 Medicines Chart
  const medCounts = {};
  medicines.forEach(m => medCounts[m.medicineName] = (medCounts[m.medicineName] || 0) + 1);
  const topMeds = Object.entries(medCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  if (isLoading) return <div className="p-8 text-center text-secondary">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <div>
          <h1 className="flex items-center gap-2" style={{ marginBottom: 0 }}>
            <Pill size={32} className="text-secondary-color" /> Medicine Schedules
          </h1>
          <p className="text-secondary mt-2">Manage resident prescriptions and dosage timing.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add Medicine Reminder
        </button>
      </div>

      <div className="grid-cards mb-8" style={{ gridTemplateColumns: '1fr 2fr' }}>
        <div className="card">
          <h3 className="mb-4 text-secondary">Today's Status</h3>
          <div style={{ height: 180, width: '100%' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[index]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            <span className="flex items-center gap-2 text-sm"><div style={{width:12,height:12,backgroundColor:STATUS_COLORS[0],borderRadius:2}}></div> Taken: {takenCount}</span>
            <span className="flex items-center gap-2 text-sm"><div style={{width:12,height:12,backgroundColor:STATUS_COLORS[1],borderRadius:2}}></div> Pending: {pendingCount}</span>
          </div>
        </div>
        
        <div className="card">
          <h3 className="mb-4 text-secondary">Most Prescribed Medicines</h3>
          <div style={{ height: 200, width: '100%' }}>
            <ResponsiveContainer>
              <BarChart data={topMeds} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{fontSize: 12}} width={100} />
                <RechartsTooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} />
                <Bar dataKey="count" fill="var(--color-primary)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="table-container animate-fade-in">
        <table className="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Resident</th>
              <th>Medicine</th>
              <th>Dosage & Frequency</th>
              <th>Timing & Instructions</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map(med => {
              const isTaken = takenStatus[med.id];
              return (
                <tr key={med.id}>
                  <td>
                    {isTaken 
                      ? <span className="badge" style={{ backgroundColor: 'var(--color-bg-main)', color: 'var(--color-text-secondary)' }}>Taken</span>
                      : <span className="badge badge-warning">Pending</span>
                    }
                  </td>
                  <td className="font-semibold">{getResidentName(med.residentId)}</td>
                  <td className="font-semibold text-primary">{med.medicineName}</td>
                  <td>
                    <div className="text-sm">
                      <span className="font-semibold">{med.dosage}</span> • {med.frequency}
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-col gap-1 text-sm">
                      <span className="flex items-center gap-1"><Clock size={12}/> {med.time}</span>
                      <span className="text-secondary">{med.instructions}</span>
                    </div>
                  </td>
                  <td>
                    <button 
                      className={`btn ${isTaken ? 'btn-outline' : 'btn-primary'}`} 
                      onClick={() => toggleStatus(med.id)}
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                    >
                      <Check size={14} /> {isTaken ? 'Undo' : 'Mark Taken'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 style={{margin: 0}}>Add Medicine Reminder</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleAdd}>
              <div className="input-group">
                <label className="input-label">Resident</label>
                <select className="input-field" required value={newMed.residentId} onChange={e => setNewMed({...newMed, residentId: e.target.value})}>
                  <option value="">Select Resident...</option>
                  {residents.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>

              <div className="flex gap-4">
                <div className="input-group flex-1">
                  <label className="input-label">Medicine Name</label>
                  <input type="text" className="input-field" required value={newMed.medicineName} onChange={e => setNewMed({...newMed, medicineName: e.target.value})} />
                </div>
                <div className="input-group flex-1">
                  <label className="input-label">Dosage (e.g. 500mg)</label>
                  <input type="text" className="input-field" required value={newMed.dosage} onChange={e => setNewMed({...newMed, dosage: e.target.value})} />
                </div>
              </div>

              <div className="flex gap-4">
                <div className="input-group flex-1">
                  <label className="input-label">Frequency</label>
                  <select className="input-field" value={newMed.frequency} onChange={e => setNewMed({...newMed, frequency: e.target.value})}>
                    <option>Once daily</option><option>Twice daily</option><option>As needed</option>
                  </select>
                </div>
                <div className="input-group flex-1">
                  <label className="input-label">Time</label>
                  <input type="text" className="input-field" placeholder="e.g. Morning, 8:00 AM" required value={newMed.time} onChange={e => setNewMed({...newMed, time: e.target.value})} />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Instructions</label>
                <input type="text" className="input-field" placeholder="e.g. Take after meals" value={newMed.instructions} onChange={e => setNewMed({...newMed, instructions: e.target.value})} />
              </div>
              
              <div className="flex justify-end gap-2 mt-6">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Reminder</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .text-secondary-color { color: var(--color-secondary); }
        .badge-warning { background-color: var(--color-warning-light); color: var(--color-warning); border-color: var(--color-warning); }
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; }
        .modal-content { width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto; }
      `}</style>
    </div>
  );
};

export default Medicines;
