import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';

const DASHBOARD_PATHS = { patient: '/dashboard/patient', doctor: '/dashboard/doctor', admin: '/dashboard/admin' };

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate(DASHBOARD_PATHS[result.user.role] || '/');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-900">HealthCare<span className="text-blue-600">+</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="text-gray-500 mt-1">Sign in to your account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {/* Demo credentials hint */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 text-sm">
            <p className="font-semibold text-blue-800 mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-blue-700">
              <p>🧑 Patient: <code className="bg-blue-100 px-1 rounded">patient@demo.com</code></p>
              <p>👨‍⚕️ Doctor: <code className="bg-blue-100 px-1 rounded">doctor@demo.com</code></p>
              <p>⚙️ Admin: <code className="bg-blue-100 px-1 rounded">admin@demo.com</code></p>
              <p className="text-xs text-blue-600 mt-1">Password: any 6+ characters</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Email Address" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            <Input label="Password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">{error}</div>
            )}
            <Button type="submit" fullWidth loading={loading} size="lg">Sign In</Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 font-medium hover:text-blue-700">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
