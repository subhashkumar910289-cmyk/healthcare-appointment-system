import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';

const DASHBOARD_PATHS = { patient: '/dashboard/patient', doctor: '/dashboard/doctor', admin: '/dashboard/admin' };

const ROLES = [
  { value: 'patient', label: 'Patient', desc: 'Book appointments with doctors', icon: '🧑' },
  { value: 'doctor', label: 'Doctor', desc: 'Manage your practice and appointments', icon: '👨‍⚕️' },
  { value: 'admin', label: 'Admin', desc: 'Manage the platform', icon: '⚙️' },
];

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ displayName: '', email: '', password: '', role: 'patient' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [doctorPending, setDoctorPending] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.displayName.trim()) errs.displayName = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email address.';
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (!form.role) errs.role = 'Please select a role.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    const result = register(form.email, form.password, form.displayName, form.role);
    setLoading(false);
    if (result.success) {
      if (form.role === 'doctor') {
        setDoctorPending(true);
      } else {
        navigate(DASHBOARD_PATHS[form.role] || '/');
      }
    }
  };

  if (doctorPending) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-md w-full text-center">
          <div className="h-16 w-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="h-8 w-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Submitted!</h2>
          <p className="text-gray-500 mb-6">Your doctor account is awaiting admin approval. You'll be notified once approved.</p>
          <Link to="/" className="text-blue-600 font-medium hover:text-blue-700">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-900">HealthCare<span className="text-blue-600">+</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-gray-500 mt-1">Join thousands of users on HealthCare+</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">I am a <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-3 gap-3">
                {ROLES.map(role => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, role: role.value }))}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${form.role === role.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="text-2xl mb-1">{role.icon}</div>
                    <div className="text-sm font-medium text-gray-900">{role.label}</div>
                  </button>
                ))}
              </div>
              {errors.role && <p className="mt-1 text-xs text-red-600">{errors.role}</p>}
            </div>

            <Input label="Full Name" name="displayName" value={form.displayName} onChange={handleChange} placeholder="John Doe" required error={errors.displayName} />
            <Input label="Email Address" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required error={errors.email} />
            <Input label="Password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Min. 8 characters" required error={errors.password} />

            <Button type="submit" fullWidth loading={loading} size="lg">Create Account</Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-medium hover:text-blue-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
