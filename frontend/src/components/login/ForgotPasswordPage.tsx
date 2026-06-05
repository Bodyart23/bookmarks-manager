import './LoginPage.css';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import BookmarkLabel from '../bookmark-label/BookmarkLabel';
import Input from '../input/Input';
import * as authApi from '@/api/authApi';
import { getErrorMessage } from '@/lib/getErrorMessage';

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) {
      setEmailError('Email is required');
      return;
    }

    setEmailError(undefined);
    setSubmitting(true);
    setApiError(null);

    try {
      await authApi.requestPasswordReset(email.trim());
      navigate('/reset-password', { replace: true, state: { email: email.trim() } });
    } catch (err) {
      setApiError(getErrorMessage(err, 'Failed to verify email'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="layout">
      <div className="card">
        <BookmarkLabel />
        <div className="card-content">
          <div className="content-header">
            <p className="title">Forgot your password?</p>
            <p className="description">
              Enter your email address and we&apos;ll take you to the password reset screen.
            </p>
          </div>
          <form className="form" onSubmit={handleSubmit} noValidate>
            {apiError && <p className="auth-error">{apiError}</p>}
            <Input
              label="Email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              isError={emailError}
            />
            <button type="submit" className="log-in" disabled={submitting}>
              {submitting ? 'Continuing…' : 'Continue'}
            </button>
          </form>
        </div>
        <div className="card-footer">
          <p>
            <span onClick={() => { navigate('/log-in', { replace: true }) }}>Back to login</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
