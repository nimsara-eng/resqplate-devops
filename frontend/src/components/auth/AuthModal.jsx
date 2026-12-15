// Login / signup popup. Real accounts go to the backend; preview buttons only switch the view.
import React, { useState } from 'react';
import { ArrowRight, HeartHandshake, Store, X } from 'lucide-react';
import Modal from '../common/Modal';
import ChoiceCard from '../common/ChoiceCard';
import FormField from '../common/FormField';
import Alert from '../common/Alert';
import AuthModeToggle from './AuthModeToggle';
import PreviewRoleButtons from './PreviewRoleButtons';
import { COLOMBO_ZONES } from '../../data/colomboData';
import { PREVIEW_PROFILES } from '../../constants/previewProfiles';

export default function AuthModal({ onClose, onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [role, setRole] = useState('receiver'); // 'receiver' | 'donor'
  const [receiverType, setReceiverType] = useState('ngo');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [zone, setZone] = useState('Colombo 03');
  const [regNo, setRegNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (authMode, creds) => {
    setError('');
    setLoading(true);
    try {
      await onAuthenticated(authMode, creds);
    } catch (err) {
      setError(err.message || 'Sign in failed. Please try again.');
      setLoading(false);
      return;
    }
    setLoading(false);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'signup' && password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }
    submit(mode, {
      name:
        name.trim() || (role === 'donor' ? 'Cinnamon Grand Kitchen' : 'Colombo Community Relief'),
      email,
      password,
      role,
      receiverType,
      zone,
      regNo,
    });
  };

  const submitLabel = loading
    ? 'Authenticating...'
    : mode === 'login'
      ? 'Sign In to ResQPlate'
      : 'Create Verified Account';

  return (
    <Modal onClose={onClose} labelledBy="auth-dialog-title">
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: 18,
        }}
      >
        <div>
          <AuthModeToggle mode={mode} onChange={setMode} />
          <h2 id="auth-dialog-title" style={{ fontSize: 22 }}>
            {mode === 'login' ? 'Welcome back to ResQPlate' : 'Join Colombo’s Food Rescue Network'}
          </h2>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="form-grid-2" style={{ marginBottom: 16 }}>
        <ChoiceCard
          selected={role === 'receiver'}
          onSelect={() => setRole('receiver')}
          icon={<HeartHandshake size={16} color="#16A34A" />}
          title="Food Receiver"
          description="NGOs, charities & households"
        />
        <ChoiceCard
          selected={role === 'donor'}
          onSelect={() => setRole('donor')}
          icon={<Store size={16} color="#0B3B24" />}
          title="Food Donor"
          description="Hotels, restaurants & bakeries"
        />
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 13 }}>
        {mode === 'signup' && (
          <>
            <FormField
              label={role === 'donor' ? 'Business / Kitchen Name' : 'Organization or Full Name'}
            >
              <input
                type="text"
                className="input-field"
                placeholder={
                  role === 'donor' ? 'e.g. Barefoot Garden Cafe' : 'e.g. Colombo Soup Kitchen'
                }
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </FormField>

            <div className="form-grid-2">
              <FormField label="Primary Colombo Area">
                <select
                  className="select-field"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                >
                  {COLOMBO_ZONES.filter((z) => z.id !== 'all').map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.short}
                    </option>
                  ))}
                </select>
              </FormField>

              {role === 'receiver' ? (
                <FormField label="Receiver Type">
                  <select
                    className="select-field"
                    value={receiverType}
                    onChange={(e) => setReceiverType(e.target.value)}
                  >
                    <option value="ngo">Registered NGO / Charity</option>
                    <option value="individual">Individual / Family</option>
                  </select>
                </FormField>
              ) : (
                <FormField label="Business Reg. No. (BRN)">
                  <input
                    type="text"
                    className="input-field mono"
                    placeholder="PV-008421"
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                  />
                </FormField>
              )}
            </div>
          </>
        )}

        <FormField label="Email Address">
          <input
            type="email"
            className="input-field"
            placeholder="you@organization.lk"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>

        <FormField label="Password">
          <input
            type="password"
            className="input-field"
            placeholder="••••••••"
            required
            minLength={mode === 'signup' ? 8 : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FormField>

        <Alert tone="error">{error}</Alert>

        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          <span>{submitLabel}</span>
          <ArrowRight size={16} />
        </button>
      </form>

      <PreviewRoleButtons
        disabled={loading}
        onPreview={(previewRole) => submit('login', PREVIEW_PROFILES[previewRole])}
      />
    </Modal>
  );
}
