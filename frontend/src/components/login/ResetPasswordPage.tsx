import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './LoginPage.css';
import BookmarkLabel from '../bookmark-label/BookmarkLabel';
import Input from '../input/Input';
import * as authApi from '@/api/authApi';
import { getErrorMessage } from '@/lib/getErrorMessage';

type LocationState = {
  email?: string;
};

type FormState = {
  password: string;
  confirmPassword: string;
};

type FormErrors = Partial<Record<keyof FormState | 'isNotEqual', string>>;

function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as LocationState | null)?.email ?? '';

  const [form, setForm] = useState<FormState>({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate('/forgot-password', { replace: true });
    }
  }, [email, navigate]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: FormErrors = {};
    if (!form.password) newErrors.password = 'Password is required';
    if (!form.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
    if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
      newErrors.isNotEqual = 'Passwords are not equal';
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) {
      return;
    }

    setSubmitting(true);
    setApiError(null);

    try {
      await authApi.resetPassword({ email, password: form.password });
      navigate('/log-in', { replace: true });
    } catch (err) {
      setApiError(getErrorMessage(err, 'Password reset failed'));
    } finally {
      setSubmitting(false);
    }
  }

  if (!email) {
    return null;
  }

  return (
    <div className="layout">
      <div className="card">
        <BookmarkLabel />
        <div className="card-content">
          <div className="content-header">
            <p className="title">Reset Your Password</p>
            <p className="description">
              Set a new password for <strong>{email}</strong>.
            </p>
          </div>
          <form className="form" onSubmit={handleSubmit} noValidate>
            {apiError && <p className="auth-error">{apiError}</p>}
            <Input
              label="New Password *"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              isError={errors.password || errors.isNotEqual}
            />
            <Input
              label="Confirm password *"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              isError={errors.confirmPassword || errors.isNotEqual}
            />
            <button type="submit" className="log-in" disabled={submitting}>
              {submitting ? 'Resetting…' : 'Reset password'}
            </button>
          </form>
        </div>
        <div className="card-footer">
          <p>
            <span onClick={() => { navigate('/forgot-password', { replace: true }) }}>
              Use a different email
            </span>
          </p>
          <p>
            <span onClick={() => { navigate('/log-in', { replace: true }) }}>Back to login</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordPage;
