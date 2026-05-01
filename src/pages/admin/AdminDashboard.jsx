import React, { useState } from 'react';
import { MOCK_DOCTORS, MOCK_USERS, MOCK_APPOINTMENTS } from '../../data/mockData.js';
import Avatar from '../../components/common/Avatar.jsx';
import Badge from '../../components/common/Badge.jsx';
import Button from '../../components/common/Button.jsx';

const PENDING_DOCTORS = [
  { id: 'pd1', displayName: 'Dr. Ravi Sharma', specialty: 'Cardiology', email: 'ravi@example.com', photoURL: null, approvalStatus: 'pending' },
  { id: 'pd2', displayName: 'Dr. Nadia Ali', specialty: 'Neurology', email: 'nadia@example.com', photoURL: null, approvalStatus: 'pending' },
];

function StatCard({ label, value, icon, color }) {
  const colors = { blue: 'bg-blue-50 text-blue-600', green: 'bg-green-50 text-green-600', yellow: 'bg-yellow-50 text-yellow-600', indigo: 'bg-indigo-50 text-indigo-600' };
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
      <div className={`h-12 w-12 rounded-xl flex items-center justify-center text-2xl ${colors[color]}`}>{icon}</div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [pendingDoctors, setPendingDoctors] = useState(PENDING_DOCTORS);
  const [doctors, setDoctors] = useState(MOCK_DOCTORS);
  const [doctorSearch, setDoctorSearch] = useState('');
  const [patientSearch, setPatientSearch] = useState('');
  const [aptFilter, setAptFilter] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleApprove = (id) => {
    setPendingDoctors(prev => prev.filter(d => d.id !== id));
    showToast('Doctor approved successfully!');
  };

  const handleReject = (id) => {
    setPendingDoctors(prev => prev.filter(d => d.id !== id));
    showToast('Doctor rejected.');
  };

  const handleRemoveDoctor = (id) => {
    setDoctors(prev => prev.filter(d => d.id !== id));
    showToast('Doctor removed from platform.');
  };

  const filteredDoctors = doctors.filter(d => d.displayName.toLowerCase().includes(doctorSearch.toLowerCase()) || d.specialty.toLowerCase().includes(doctorSearch.toLowerCase()));
  const filteredPatients = MOCK_USERS.filter(u => u.role === 'patient' && (u.displayName.toLowerCase().includes(patientSearch.toLowerCase()) || u.email.toLowerCase().includes(patientSearch.toLowerCase())));
  const filteredApts = MOCK_APPOINTMENTS.filter(a => !aptFilter || a.status === aptFilter);

  const TABS = [
    { key: 'overview', label: 'Overview' },
    { key: 'approvals', label: `Approvals ${pendingDoctors.length > 0 ? `(${pendingDoctors.length})` : ''}` },
    { key: 'doctors', label: 'Doctors' },
    { key: 'patients', label: 'Patients' },
    { key: 'appointments', label: 'Appointments' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your healthcare platform</p>
          <div className="flex gap-1 mt-6 overflow-x-auto">
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${activeTab === tab.key ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Patients" value={MOCK_USERS.filter(u => u.role === 'patient').length} icon="🧑" color="blue" />
              <StatCard label="Approved Doctors" value={doctors.filter(d => d.approvalStatus === 'approved').length} icon="👨‍⚕️" color="green" />
              <StatCard label="Pending Approvals" value={pendingDoctors.length} icon="⏳" color="yellow" />
              <StatCard label="Total Appointments" value={MOCK_APPOINTMENTS.length} icon="📅" color="indigo" />
            </div>

            {/* Recent appointments */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900">Recent Appointments</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Patient', 'Doctor', 'Date', 'Time', 'Status'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {MOCK_APPOINTMENTS.map(apt => (
                      <tr key={apt.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">{apt.patientName}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{apt.doctorName}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{apt.date}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{apt.timeSlot}</td>
                        <td className="px-4 py-3"><Badge status={apt.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Approvals */}
        {activeTab === 'approvals' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Pending Doctor Approvals</h2>
            {pendingDoctors.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
                <div className="text-5xl mb-3">✅</div>
                <p className="text-gray-500">No pending approvals.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingDoctors.map(doc => (
                  <div key={doc.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar src={doc.photoURL} name={doc.displayName} size="md" />
                      <div>
                        <p className="font-semibold text-gray-900">{doc.displayName}</p>
                        <p className="text-sm text-blue-600">{doc.specialty}</p>
                        <p className="text-xs text-gray-500">{doc.email}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="success" size="sm" onClick={() => handleApprove(doc.id)}>Approve</Button>
                      <Button variant="danger" size="sm" onClick={() => handleReject(doc.id)}>Reject</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Doctors */}
        {activeTab === 'doctors' && (
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">All Doctors ({filteredDoctors.length})</h2>
              <input
                type="text"
                placeholder="Search doctors..."
                value={doctorSearch}
                onChange={e => setDoctorSearch(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] w-full sm:w-64"
              />
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Doctor', 'Specialty', 'Rating', 'Status', 'Action'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredDoctors.map(doc => (
                      <tr key={doc.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar src={doc.photoURL} name={doc.displayName} size="sm" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{doc.displayName}</p>
                              <p className="text-xs text-gray-500">{doc.yearsOfExperience}y exp</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">{doc.specialty}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">⭐ {doc.rating}</td>
                        <td className="px-4 py-3"><Badge status={doc.approvalStatus} /></td>
                        <td className="px-4 py-3">
                          <Button variant="danger" size="sm" onClick={() => handleRemoveDoctor(doc.id)}>Remove</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Patients */}
        {activeTab === 'patients' && (
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">All Patients ({filteredPatients.length})</h2>
              <input
                type="text"
                placeholder="Search patients..."
                value={patientSearch}
                onChange={e => setPatientSearch(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] w-full sm:w-64"
              />
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Patient', 'Email', 'Role'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredPatients.map(user => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar name={user.displayName} size="sm" />
                            <p className="text-sm font-medium text-gray-900">{user.displayName}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">{user.email}</td>
                        <td className="px-4 py-3"><span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full capitalize">{user.role}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Appointments */}
        {activeTab === 'appointments' && (
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900">All Appointments</h2>
              <select
                value={aptFilter}
                onChange={e => setAptFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white min-h-[44px]"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Ref', 'Patient', 'Doctor', 'Date', 'Time', 'Status'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredApts.map(apt => (
                      <tr key={apt.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-xs font-mono text-gray-500">{apt.referenceNumber}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{apt.patientName}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{apt.doctorName}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{apt.date}</td>
                        <td className="px-4 py-3 text-sm text-gray-500">{apt.timeSlot}</td>
                        <td className="px-4 py-3"><Badge status={apt.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
