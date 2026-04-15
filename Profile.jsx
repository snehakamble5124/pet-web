import React, { useState } from 'react';

function Profile() {
  const [profileData, setProfileData] = useState({
    name: 'Max', breed: 'Golden Retriever',
    age: '3 years', gender: 'Male', weight: '28 kg',
    microchip: '985612345678', owner: 'Rahul Sharma'
  });

  const [records, setRecords] = useState([
    { id: 1, date: '15 May 2023', type: 'Vaccination', desc: 'Annual Booster, Rabies', vet: 'Dr. Mehta' },
    { id: 2, date: '12 Jan 2023', type: 'Checkup', desc: 'General Wellness', vet: 'Dr. Sarah' }
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newRecord, setNewRecord] = useState({ date: '', type: 'Vaccination', desc: '', vet: '' });

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (!newRecord.date || !newRecord.desc) return;
    setRecords([{ id: Date.now(), ...newRecord }, ...records]);
    setNewRecord({ date: '', type: 'Vaccination', desc: '', vet: '' });
    setShowAddModal(false);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '2.5rem auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2.5rem' }}>
      
      {/* Profile Sidebar */}
      <div style={{ background: 'white', borderRadius: '12px', padding: '1.8rem', boxShadow: '0 5px 15px rgba(0,0,0,0.08)', position: 'sticky', top: '100px', height: 'fit-content' }}>
        <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 1.2rem' }}>
          <img src="https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=300" alt="Pet Profile" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '6px solid var(--light)' }} />
          <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: 'var(--secondary)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <i className="fas fa-camera"></i>
          </div>
        </div>
        
        {isEditing ? (
          <div style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
            <input type="text" name="name" value={profileData.name} onChange={handleProfileChange} style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', textAlign: 'center', width: '100%', marginBottom: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }} />
            <input type="text" name="breed" value={profileData.breed} onChange={handleProfileChange} style={{ textAlign: 'center', width: '100%', border: '1px solid #ddd', borderRadius: '4px', padding: '0.2rem' }} />
          </div>
        ) : (
          <>
            <h2 style={{ textAlign: 'center', fontSize: '1.7rem', color: 'var(--primary)', marginBottom: '0.3rem' }}>{profileData.name}</h2>
            <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '1.8rem' }}>{profileData.breed}</p>
          </>
        )}

        <div style={{ marginBottom: '1.8rem' }}>
          {['age', 'gender', 'weight', 'microchip', 'owner'].map(key => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', paddingBottom: '0.9rem', borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ fontWeight: 600, color: '#475569', textTransform: 'capitalize' }}>{key}</span>
              {isEditing ? (
                <input type="text" name={key} value={profileData[key]} onChange={handleProfileChange} style={{ width: '60%', textAlign: 'right', border: '1px solid #ddd', borderRadius: '4px', padding: '0.2rem' }} />
              ) : (
                <span style={{ color: '#0f172a', fontWeight: 500 }}>{profileData[key]}</span>
              )}
            </div>
          ))}
        </div>

        <button 
          onClick={() => setIsEditing(!isEditing)}
          style={{ width: '100%', background: isEditing ? 'var(--success)' : 'var(--secondary)', color: 'white', padding: '0.8rem', borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s' }}>
          <i className={isEditing ? "fas fa-check" : "fas fa-edit"}></i> {isEditing ? 'Save Profile' : 'Edit Profile'}
        </button>
      </div>

      {/* Main Dashboard Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        {/* Medical Table */}
        <div style={{ background: 'white', borderRadius: '12px', padding: '1.8rem', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)' }}>Medical & Vaccination Records</h3>
            <button 
              onClick={() => setShowAddModal(true)}
              style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
              <i className="fas fa-plus"></i> Add Record
            </button>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#f8fafc', color: '#475569' }}>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Date</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Type</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Description</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Veterinarian</th>
                </tr>
              </thead>
              <tbody>
                {records.map(rec => (
                  <tr key={rec.id}>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', fontWeight: 500 }}>{rec.date}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9' }}><span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>{rec.type}</span></td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', color: '#475569' }}>{rec.desc}</td>
                    <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', color: '#475569' }}>{rec.vet}</td>
                  </tr>
                ))}
                {records.length === 0 && <tr><td colSpan="4" style={{ padding: '1rem', textAlign: 'center', color: '#64748b' }}>No medical records found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order History */}
        <div style={{ background: 'white', borderRadius: '12px', padding: '1.8rem', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)', borderBottom: '2px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Order & Service History</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#f8fafc', color: '#475569' }}>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Order ID</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Date</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Items</th>
                  <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', fontWeight: 500 }}>#PC-78995</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9' }}>12/06/2026</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', color: '#475569' }}>Premium Dog Food (2)</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9' }}><span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>Delivered</span></td>
                </tr>
                <tr>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', fontWeight: 500 }}>#PC-98945</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9' }}>10/06/2026</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', color: '#475569' }}>Grooming Booking</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9' }}><span style={{ backgroundColor: '#fef3c7', color: '#92400e', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Add Record Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', width: '90%', maxWidth: '400px', position: 'relative' }}>
            <button 
              onClick={() => setShowAddModal(false)}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#94a3b8' }}>
              <i className="fas fa-times"></i>
            </button>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Add New Record</h3>
            <form onSubmit={handleAddRecord}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#475569', fontWeight: 500 }}>Date</label>
                <input type="date" required value={newRecord.date} onChange={e => setNewRecord({...newRecord, date: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#475569', fontWeight: 500 }}>Record Type</label>
                <select value={newRecord.type} onChange={e => setNewRecord({...newRecord, type: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                  <option value="Vaccination">Vaccination</option>
                  <option value="Checkup">Checkup</option>
                  <option value="Surgery">Surgery</option>
                  <option value="Medication">Medication</option>
                </select>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#475569', fontWeight: 500 }}>Description</label>
                <input type="text" required placeholder="e.g. Rabies Booster" value={newRecord.desc} onChange={e => setNewRecord({...newRecord, desc: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#475569', fontWeight: 500 }}>Veterinarian (Optional)</label>
                <input type="text" placeholder="e.g. Dr. Mehta" value={newRecord.vet} onChange={e => setNewRecord({...newRecord, vet: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <button type="submit" style={{ width: '100%', padding: '0.9rem', background: 'var(--secondary)', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}>
                Save Record
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Profile;
