import React, { useState, useEffect } from 'react';
import { Search, Plus, User, Trash2, X, CreditCard, HeartHandshake } from 'lucide-react';
import { fetchResidents, addResident, deleteResident } from '../api';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Residents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [residents, setResidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedResident, setSelectedResident] = useState(null);
  const [newRes, setNewRes] = useState({
    name: '', age: '', gender: 'Male', room: '', bloodGroup: 'O+',
    emergencyContact: { name: '', relation: '', phone: '' },
    allergies: [], medicalConditions: []
  });

  const loadData = async () => {
    try {
      const data = await fetchResidents();
      setResidents(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const formattedRes = {
      ...newRes,
      allergies: newRes.allergies.length ? newRes.allergies.toString().split(',') : ['None'],
      medicalConditions: newRes.medicalConditions.length ? newRes.medicalConditions.toString().split(',') : ['None'],
      admissionDate: new Date().toISOString().split('T')[0]
    };
    await addResident(formattedRes);
    setIsModalOpen(false);
    loadData();
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this resident?')) {
      await deleteResident(id);
      loadData();
    }
  };

  const filteredResidents = residents.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Analytics Data
  const genderData = [
    { name: 'Male', value: residents.filter(r => r.gender === 'Male').length },
    { name: 'Female', value: residents.filter(r => r.gender === 'Female').length }
  ];
  const COLORS = ['#232F3E', '#FF9900']; // Amazon Theme colors

  const ageData = [
    { range: '60-70', count: residents.filter(r => r.age >= 60 && r.age <= 70).length },
    { range: '71-80', count: residents.filter(r => r.age > 70 && r.age <= 80).length },
    { range: '81-90', count: residents.filter(r => r.age > 80 && r.age <= 90).length },
    { range: '90+', count: residents.filter(r => r.age > 90).length },
  ];

  if (isLoading) return <div className="p-8 text-center text-secondary">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6 flex-col-mobile gap-4">
        <h1 style={{ marginBottom: 0 }}>Resident Management</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add Resident
        </button>
      </div>

      <div className="grid-cards mb-8" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card">
          <h3 className="mb-4 text-secondary">Gender Distribution</h3>
          <div style={{ height: 200, width: '100%' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={genderData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            <span className="flex items-center gap-2 text-sm"><div style={{width:12,height:12,backgroundColor:COLORS[0],borderRadius:2}}></div> Male: {genderData[0].value}</span>
            <span className="flex items-center gap-2 text-sm"><div style={{width:12,height:12,backgroundColor:COLORS[1],borderRadius:2}}></div> Female: {genderData[1].value}</span>
          </div>
        </div>
        <div className="card">
          <h3 className="mb-4 text-secondary">Age Demographics</h3>
          <div style={{ height: 220, width: '100%' }}>
            <ResponsiveContainer>
              <BarChart data={ageData} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                <XAxis dataKey="range" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} />
                <Bar dataKey="count" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card mb-6 flex gap-4 items-center">
        <div className="input-field flex items-center gap-2" style={{ flex: 1, display: 'flex' }}>
          <Search size={18} className="text-secondary" />
          <input 
            type="text" 
            placeholder="Search by name or room number..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', background: 'transparent' }}
          />
        </div>
      </div>

      <div className="table-container animate-fade-in">
        <table className="data-table">
          <thead>
            <tr>
              <th>Resident</th>
              <th>Room</th>
              <th>Medical Info</th>
              <th>Blood Group</th>
              <th>Emergency Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredResidents.map(resident => (
              <tr key={resident.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar bg-primary-light text-primary">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="font-semibold">{resident.name}</div>
                      <div className="text-sm text-secondary">Age: {resident.age} | {resident.gender}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-secondary">{resident.room}</span></td>
                <td>
                  <div className="text-sm">
                    <strong>Conditions:</strong> {resident.medicalConditions.join(', ')}<br/>
                    <strong>Allergies:</strong> <span className="text-danger">{resident.allergies.join(', ')}</span>
                  </div>
                </td>
                <td><span className="badge badge-danger">{resident.bloodGroup}</span></td>
                <td>
                  <div className="text-sm">
                    <div>{resident.emergencyContact.name} ({resident.emergencyContact.relation})</div>
                    <div className="text-secondary">{resident.emergencyContact.phone}</div>
                  </div>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button className="btn btn-primary" onClick={() => setSelectedResident(resident)} style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} title="View ID Card">
                      <CreditCard size={14}/>
                    </button>
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Edit</button>
                    <button className="btn btn-outline" onClick={() => handleDelete(resident.id)} style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }}>
                      <Trash2 size={14}/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 style={{margin: 0}}>Add New Resident</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleAdd}>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input type="text" className="input-field" required value={newRes.name} onChange={e => setNewRes({...newRes, name: e.target.value})} />
              </div>

              <div className="flex gap-4">
                <div className="input-group flex-1">
                  <label className="input-label">Age</label>
                  <input type="number" className="input-field" required value={newRes.age} onChange={e => setNewRes({...newRes, age: e.target.value})} />
                </div>
                <div className="input-group flex-1">
                  <label className="input-label">Gender</label>
                  <select className="input-field" value={newRes.gender} onChange={e => setNewRes({...newRes, gender: e.target.value})}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div className="input-group flex-1">
                  <label className="input-label">Room</label>
                  <input type="text" className="input-field" required value={newRes.room} onChange={e => setNewRes({...newRes, room: e.target.value})} />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Blood Group</label>
                <select className="input-field" value={newRes.bloodGroup} onChange={e => setNewRes({...newRes, bloodGroup: e.target.value})}>
                  <option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Medical Conditions (comma separated)</label>
                <input type="text" className="input-field" value={newRes.medicalConditions} onChange={e => setNewRes({...newRes, medicalConditions: e.target.value})} />
              </div>
              
              <div className="input-group">
                <label className="input-label">Emergency Contact Name</label>
                <input type="text" className="input-field" required value={newRes.emergencyContact.name} onChange={e => setNewRes({...newRes, emergencyContact: {...newRes.emergencyContact, name: e.target.value}})} />
              </div>
              <div className="input-group">
                <label className="input-label">Emergency Phone</label>
                <input type="text" className="input-field" required value={newRes.emergencyContact.phone} onChange={e => setNewRes({...newRes, emergencyContact: {...newRes.emergencyContact, phone: e.target.value}})} />
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Resident</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedResident && (
        <div className="modal-overlay" onClick={() => setSelectedResident(null)}>
          <div className="modal-content card animate-fade-in id-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px', padding: '0', overflow: 'hidden' }}>
            <div style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '1.5rem', textAlign: 'center', position: 'relative' }}>
              <button className="icon-btn" onClick={() => setSelectedResident(null)} style={{ position: 'absolute', top: '10px', right: '10px', color: 'white' }}><X size={20} /></button>
              <HeartHandshake size={32} className="mx-auto mb-2" />
              <h2 style={{ margin: 0, color: 'white' }}>Resident ID Card</h2>
              <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>ElderCare Management System</div>
            </div>
            
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--color-bg-main)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', border: '3px solid var(--color-primary-light)' }}>
                <User size={40} className="text-secondary" />
              </div>
              
              <h2 style={{ marginBottom: '0.25rem' }}>{selectedResident.name}</h2>
              <div className="badge badge-primary mb-4" style={{ fontSize: '1rem' }}>ID: {selectedResident.id}</div>
              
              <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left', backgroundColor: 'var(--color-bg-main)', padding: '1rem', borderRadius: '8px' }}>
                <div>
                  <div className="text-xs text-secondary uppercase font-semibold">Age / Gender</div>
                  <div className="font-semibold">{selectedResident.age} • {selectedResident.gender}</div>
                </div>
                <div>
                  <div className="text-xs text-secondary uppercase font-semibold">Room No.</div>
                  <div className="font-semibold">{selectedResident.room}</div>
                </div>
                <div>
                  <div className="text-xs text-secondary uppercase font-semibold">Blood Group</div>
                  <div className="font-semibold text-danger">{selectedResident.bloodGroup}</div>
                </div>
                <div>
                  <div className="text-xs text-secondary uppercase font-semibold">Admission</div>
                  <div className="font-semibold">{selectedResident.admissionDate}</div>
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <div className="text-xs text-secondary uppercase font-semibold">Emergency Contact</div>
                  <div className="font-semibold">{selectedResident.emergencyContact.name} ({selectedResident.emergencyContact.phone})</div>
                </div>
              </div>
            </div>
            
            <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1rem', textAlign: 'center', fontSize: '0.75rem' }}>
              This card is the property of ElderCare Management.
            </div>
          </div>
        </div>
      )}

      <style>{`
        .avatar { width: 40px; height: 40px; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; }
        .text-secondary { color: var(--color-text-secondary); }
        .bg-primary-light { background: var(--color-primary-light); }
        .text-primary { color: var(--color-primary); }
        .text-danger { color: var(--color-danger); }
        .font-semibold { font-weight: 600; }
        .text-sm { font-size: 0.875rem; }
        .flex-1 { flex: 1; }
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; }
        .modal-content { width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .id-card { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); }
        
        @media (max-width: 768px) { .flex-col-mobile { flex-direction: column; align-items: flex-start; } }
      `}</style>
    </div>
  );
};

export default Residents;
