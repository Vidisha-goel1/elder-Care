import React, { useState, useEffect } from 'react';
import { Heart, Coins, Shirt, Pill, Gift } from 'lucide-react';
import { fetchDonations } from '../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Donations = () => {
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDonations().then(data => {
      setDonations(data);
      setIsLoading(false);
    });
  }, []);

  const getIconForType = (type) => {
    switch(type) {
      case 'Financial': return <Coins size={24} />;
      case 'Clothes': return <Shirt size={24} />;
      case 'Medicines': return <Pill size={24} />;
      default: return <Gift size={24} />;
    }
  };

  const getColorForType = (type) => {
    switch(type) {
      case 'Financial': return 'primary';
      case 'Clothes': return 'secondary';
      case 'Medicines': return 'warning';
      default: return 'primary';
    }
  };

  // Group data by type for the chart
  const campaignData = donations.reduce((acc, curr) => {
    const existing = acc.find(item => item.type === curr.type);
    if (existing) {
      existing.raised += curr.raised;
      existing.goal += curr.goal;
    } else {
      acc.push({ type: curr.type, raised: curr.raised, goal: curr.goal });
    }
    return acc;
  }, []);

  if (isLoading) return <div className="p-8 text-center text-secondary">Loading donation campaigns...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8 flex-col-mobile gap-4">
        <div>
          <h1 className="flex items-center gap-2" style={{ marginBottom: 0 }}>
            <Heart size={32} className="text-danger" fill="currentColor" /> Support & Donations
          </h1>
          <p className="text-secondary mt-2">Manage fundraising and material donation campaigns.</p>
        </div>
        <button className="btn btn-primary" style={{ backgroundColor: 'var(--color-danger)' }}>
          <Heart size={18} /> New Campaign
        </button>
      </div>

      <div className="card mb-8">
        <h3 className="mb-4 text-secondary">Campaign Progress by Category</h3>
        <div style={{ height: 250, width: '100%' }}>
          <ResponsiveContainer>
            <BarChart data={campaignData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} />
              <Legend />
              <Bar dataKey="raised" stackId="a" name="Total Raised" fill="var(--color-secondary)" />
              <Bar dataKey="goal" stackId="a" name="Target Goal" fill="var(--color-primary-light)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-cards">
        {donations.map(donation => {
          const progress = Math.min(100, Math.round((donation.raised / donation.goal) * 100));
          const colorClass = getColorForType(donation.type);
          
          return (
            <div key={donation.id} className="card campaign-card">
              <div className="flex justify-between items-start mb-4">
                <div className={`icon-box bg-${colorClass}-light text-${colorClass}`}>
                  {getIconForType(donation.type)}
                </div>
                <span className={`badge badge-${colorClass}`}>{donation.type}</span>
              </div>
              
              <h3 className="mb-2">{donation.campaignName}</h3>
              <p className="text-sm text-secondary mb-6">{donation.description}</p>
              
              <div className="mt-auto">
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>{donation.type === 'Financial' ? '$' : ''}{donation.raised} Raised</span>
                  <span className="text-secondary">Goal: {donation.type === 'Financial' ? '$' : ''}{donation.goal}</span>
                </div>
                
                <div className="progress-bar-bg">
                  <div 
                    className={`progress-bar-fill bg-${colorClass}`} 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="text-right text-xs text-secondary mt-2">{progress}% completed</div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
        .campaign-card { display: flex; flex-direction: column; }
        
        .icon-box { width: 48px; height: 48px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; }
        
        .bg-primary-light { background-color: var(--color-primary-light); }
        .text-primary { color: var(--color-primary); }
        .bg-primary { background-color: var(--color-primary); }
        
        .bg-secondary-light { background-color: var(--color-secondary-light); }
        .text-secondary-color { color: var(--color-secondary); }
        .bg-secondary { background-color: var(--color-secondary); }
        
        .bg-warning-light { background-color: var(--color-warning-light); }
        .text-warning { color: var(--color-warning); }
        .bg-warning { background-color: var(--color-warning); }
        
        .text-danger { color: var(--color-danger); }
        
        .progress-bar-bg { width: 100%; height: 8px; background-color: var(--color-bg-main); border-radius: var(--radius-full); overflow: hidden; }
        .progress-bar-fill { height: 100%; border-radius: var(--radius-full); transition: width 1s ease-out; }
        
        .mt-auto { margin-top: auto; }
        .text-xs { font-size: 0.75rem; }
        
        @media (max-width: 768px) { .flex-col-mobile { flex-direction: column; align-items: flex-start; } }
      `}</style>
    </div>
  );
};

export default Donations;
