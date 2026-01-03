import React, { useState, useEffect } from 'react';
import Login from './Login';
import { Users, Calendar, Activity, PlusCircle, Trash2, LayoutDashboard, ClipboardList, Search, Filter, Printer, Edit3, X } from 'lucide-react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(''); // 'Doctor' or 'Assistant'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  
  // حالة النافذة المنبثقة للوصفة الطبية
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem('clinic_pro_v3_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ name: '', phone: '', age: '', date: '', time: '', type: 'Consultation', notes: '' });

  useEffect(() => {
    localStorage.setItem('clinic_pro_v3_data', JSON.stringify(patients));
  }, [patients]);

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.phone.includes(searchTerm);
    const matchesFilter = filterType === 'All' || p.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleAddAppointment = (e) => {
    e.preventDefault();
    if (!form.name || !form.date || !form.time) return alert('Please fill all required fields');
    setPatients([{ ...form, id: Date.now(), status: 'Confirmed', notes: '' }, ...patients]);
    setForm({ name: '', phone: '', age: '', date: '', time: '', type: 'Consultation', notes: '' });
    setActiveTab('patients');
  };

  const saveNotes = (id, notes) => {
    const updated = patients.map(p => p.id === id ? { ...p, notes } : p);
    setPatients(updated);
  };

  const printPrescription = (patient) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Prescription - ${patient.name}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 50px; color: #333; }
            .header { text-align: center; border-bottom: 3px solid #3b82f6; padding-bottom: 20px; margin-bottom: 30px; }
            .info { display: flex; justify-content: space-between; margin-bottom: 40px; background: #f8fafc; padding: 15px; border-radius: 10px; }
            .prescription-body { min-height: 400px; padding: 20px; border: 1px dashed #cbd5e1; border-radius: 10px; font-size: 18px; line-height: 1.6; }
            .footer { margin-top: 50px; text-align: right; font-weight: bold; }
            .rx-symbol { font-size: 40px; color: #3b82f6; margin-bottom: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>CLINIC PRO MEDICAL CENTER</h1>
            <p>Specialized Medical Care | License: #123456789</p>
          </div>
          <div class="info">
            <div><strong>Patient:</strong> ${patient.name}</div>
            <div><strong>Age:</strong> ${patient.age || '--'}</div>
            <div><strong>Date:</strong> ${patient.date}</div>
          </div>
          <div class="rx-symbol">℞</div>
          <div class="prescription-body">
            <h3>Medical Instructions / Medication:</h3>
            <p>${(patient.notes || 'No medication prescribed.').replace(/\n/g, '<br>')}</p>
          </div>
          <div class="footer">
            <p>Doctor's Signature</p>
            <br/><br/>
            <p>__________________________</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  if (!isLoggedIn) return <Login onLogin={(role) => { setIsLoggedIn(true); setUserRole(role); }} />;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f0f4f8', direction: 'ltr', fontFamily: 'Segoe UI, sans-serif' }}>
      
      {/* Sidebar */}
      <div style={{ width: '280px', backgroundColor: '#1e293b', color: '#fff', padding: '30px', position: 'fixed', height: '100vh', boxShadow: '4px 0 10px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <Activity size={45} color="#3b82f6" style={{ marginBottom: '10px' }} />
          <h1 style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '1px' }}>CLINIC PRO</h1>
          <div style={{ fontSize: '12px', background: '#3b82f6', display: 'inline-block', padding: '3px 12px', borderRadius: '20px', marginTop: '10px' }}>{userRole.toUpperCase()}</div>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <MenuBtn active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={20}/>} text="Overview" />
          <MenuBtn active={activeTab === 'add'} onClick={() => setActiveTab('add')} icon={<PlusCircle size={20}/>} text="Registration" />
          <MenuBtn active={activeTab === 'patients'} onClick={() => setActiveTab('patients')} icon={<ClipboardList size={20}/>} text="Medical Records" />
        </nav>
        <button onClick={() => setIsLoggedIn(false)} style={logoutBtnStyle}>Sign Out</button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: '280px', padding: '40px' }}>
        
        {/* Top Search & Filter Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginBottom: '30px', backgroundColor: '#fff', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search style={{ position: 'absolute', left: '15px', top: '12px', color: '#94a3b8' }} size={20} />
            <input 
              type="text" 
              placeholder="Search patients by name or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '16px' }}
            />
          </div>
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            style={{ padding: '10px 20px', borderRadius: '10px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontWeight: '600' }}
          >
            <option value="All">All Visits</option>
            <option value="Consultation">Consultation</option>
            <option value="Follow-up">Follow-up</option>
            <option value="Emergency">Emergency</option>
          </select>
        </div>

        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            <StatCard title="Total Patients" count={patients.length} icon={<Users color="#3b82f6"/>} color="#3b82f6" />
            <StatCard title="Today's Appointments" count={patients.filter(p => p.date === new Date().toISOString().split('T')[0]).length} icon={<Calendar color="#10b981"/>} color="#10b981" />
            <StatCard title="Critical/Urgent" count={patients.filter(p => p.type === 'Emergency').length} icon={<Activity color="#ef4444"/>} color="#ef4444" />
          </div>
        )}

        {/* Add Patient Tab */}
        {activeTab === 'add' && (
          <div style={cardStyle}>
            <h2 style={{ marginBottom: '30px', color: '#1e293b', borderBottom: '2px solid #f1f5f9', paddingBottom: '10px' }}>Register New Patient</h2>
            <form onSubmit={handleAddAppointment} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
              <InputGroup label="Patient Full Name" icon={<Users size={18}/>}>
                <input style={inputStyle} type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </InputGroup>
              <InputGroup label="Phone Number" icon={<Activity size={18}/>}>
                <input style={inputStyle} type="text" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </InputGroup>
              <InputGroup label="Date" icon={<Calendar size={18}/>}>
                <input style={inputStyle} type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
              </InputGroup>
              <InputGroup label="Time" icon={<Clock size={18}/>}>
                <input style={inputStyle} type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required />
              </InputGroup>
              <InputGroup label="Visit Type">
                <select style={inputStyle} value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                  <option>Consultation</option>
                  <option>Follow-up</option>
                  <option>Emergency</option>
                </select>
              </InputGroup>
              <button style={submitBtnStyle}>Complete Registration</button>
            </form>
          </div>
        )}

        {/* Records List Tab */}
        {activeTab === 'patients' && (
          <div style={cardStyle}>
            <h2 style={{ marginBottom: '25px' }}>Patient Management</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: '#f8fafc' }}>
                <tr>
                  <th style={thStyle}>Patient Info</th>
                  <th style={thStyle}>Date & Time</th>
                  <th style={thStyle}>Type</th>
                  <th style={thStyle}>Medical Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: '700', color: '#1e293b' }}>{p.name}</div>
                      <div style={{ fontSize: '13px', color: '#64748b' }}>{p.phone}</div>
                    </td>
                    <td style={tdStyle}>{p.date}<br/><span style={{ fontSize: '13px', color: '#64748b' }}>{p.time}</span></td>
                    <td style={tdStyle}><span style={badgeStyle(p.type)}>{p.type}</span></td>
                    <td style={tdStyle}>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        {userRole === 'Doctor' && (
                          <button 
                            onClick={() => { setSelectedPatient(p); setIsModalOpen(true); }}
                            style={actionBtnStyle('#eff6ff', '#2563eb')}
                            title="Write Prescription"
                          >
                            <Edit3 size={18}/>
                          </button>
                        )}
                        <button onClick={() => printPrescription(p)} style={actionBtnStyle('#f0fdf4', '#16a34a')} title="Print Prescription"><Printer size={18}/></button>
                        {userRole === 'Doctor' && (
                          <button onClick={() => { if(window.confirm('Delete?')) setPatients(patients.filter(i => i.id !== p.id)) }} style={actionBtnStyle('#fef2f2', '#dc2626')}><Trash2 size={18}/></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Prescription Modal (نافذة كتابة الوصفة) */}
      {isModalOpen && selectedPatient && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3>Prescription for: {selectedPatient.name}</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X/></button>
            </div>
            <textarea 
              style={modalTextareaStyle} 
              placeholder="Type medications, dosage, and instructions here..."
              defaultValue={selectedPatient.notes}
              onChange={(e) => saveNotes(selectedPatient.id, e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid #ddd', cursor: 'pointer' }}>Close & Save</button>
              <button onClick={() => { printPrescription(selectedPatient); setIsModalOpen(false); }} style={{ padding: '10px 20px', borderRadius: '8px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', cursor: 'pointer' }}>Print Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Components & Styles ---
const MenuBtn = ({ active, onClick, icon, text }) => (
  <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '100%', padding: '15px 20px', borderRadius: '12px', border: 'none', backgroundColor: active ? '#3b82f6' : 'transparent', color: active ? '#fff' : '#94a3b8', cursor: 'pointer', transition: '0.3s', fontWeight: active ? '700' : '500' }}>
    {icon} {text}
  </button>
);

const StatCard = ({ title, count, icon, color }) => (
  <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)', borderLeft: `6px solid ${color}` }}>
    <div><div style={{ color: '#64748b', fontSize: '14px', fontWeight: 'bold' }}>{title}</div><div style={{ fontSize: '32px', fontWeight: '800', color: '#1e293b' }}>{count}</div></div>
    <div style={{ backgroundColor: '#f1f5f9', padding: '15px', borderRadius: '15px' }}>{icon}</div>
  </div>
);

const InputGroup = ({ label, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <label style={{ fontSize: '14px', fontWeight: '700', color: '#475569' }}>{label}</label>
    {children}
  </div>
);

const badgeStyle = (type) => ({ backgroundColor: type === 'Emergency' ? '#fee2e2' : '#dbeafe', color: type === 'Emergency' ? '#b91c1c' : '#1e40af', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800' });
const cardStyle = { backgroundColor: '#fff', padding: '40px', borderRadius: '25px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' };
const inputStyle = { padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '16px', outline: 'none', backgroundColor: '#f8fafc' };
const submitBtnStyle = { gridColumn: 'span 2', padding: '18px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '800', fontSize: '16px', boxShadow: '0 4px 6px rgba(59, 130, 246, 0.3)' };
const thStyle = { padding: '20px', color: '#64748b', textAlign: 'left', fontSize: '14px' };
const tdStyle = { padding: '20px' };
const actionBtnStyle = (bg, color) => ({ backgroundColor: bg, color: color, border: 'none', padding: '10px', borderRadius: '10px', cursor: 'pointer', transition: '0.2s' });
const logoutBtnStyle = { position: 'absolute', bottom: '30px', width: '220px', padding: '15px', backgroundColor: '#334155', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' };

// Modal Styles
const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 };
const modalContentStyle = { backgroundColor: '#fff', padding: '30px', borderRadius: '20px', width: '600px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' };
const modalTextareaStyle = { width: '100%', height: '250px', padding: '15px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', fontFamily: 'inherit' };

const Clock = ({size}) => <Activity size={size} />; // Fallback for clock icon

export default App;