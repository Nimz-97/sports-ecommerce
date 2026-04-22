import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { sendRegistrationOtp } from '../services/authService';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', otp: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [otpSending, setOtpSending] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      await register(form);
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleSendOtp = async () => {
    if (!form.email) {
      setError('Please enter your email first');
      return;
    }

    setError('');
    setSuccess('');
    setOtpSending(true);

    try {
      const result = await sendRegistrationOtp(form.email);
      setSuccess(result.message || 'OTP sent successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setOtpSending(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <h2 className="mb-3">Register</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <div className="input-group">
              <input
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={handleSendOtp}
                disabled={otpSending}
              >
                {otpSending ? 'Sending...' : 'Send OTP'}
              </button>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">OTP</label>
            <input
              type="text"
              name="otp"
              className="form-control"
              value={form.otp}
              onChange={handleChange}
              minLength={6}
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              required
            />
          </div>
          <button className="btn btn-success" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>
        <p className="mt-3">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
