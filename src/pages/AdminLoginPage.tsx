import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  getAdminToken, 
  setAdminToken, 
  setAdminUser 
} from '../services/adminStore';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  KeyRound, 
  X,
  Info,
  ArrowRight,
  RotateCcw,
  Copy,
  Check
} from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();

  // Form Inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Status Indicators
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Password Reset Modal (Two-step secure recovery)
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetStep, setResetStep] = useState<1 | 2>(1);
  const [resetEmail, setResetEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetStatus, setResetStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Auto redirect if already verified
  useEffect(() => {
    const token = getAdminToken();
    if (token) {
      fetch('/api/admin/verify', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => {
          if (res.ok) {
            navigate('/admin');
          }
        })
        .catch(() => {});
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail) {
      setErrorMessage('Please enter your administrator email address.');
      return;
    }
    if (!cleanPassword) {
      setErrorMessage('Please enter your security password.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: cleanEmail,
          password: cleanPassword,
        }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        setAdminToken(data.token, rememberMe);
        setAdminUser(data.user, rememberMe);
        setSuccessMessage(`Authentication successful! Welcome, ${data.user?.fullName || 'Administrator'}.`);
        
        setTimeout(() => {
          navigate('/admin');
        }, 500);
      } else {
        setErrorMessage(data.error || 'Authentication rejected. Please verify your credentials.');
      }
    } catch {
      setErrorMessage('Database connection failure or authentication server unreachable. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 1: Request Password Reset Code
  const handleRequestResetCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetStatus(null);

    const cleanResetEmail = resetEmail.trim();
    if (!cleanResetEmail || !cleanResetEmail.includes('@')) {
      setResetStatus({
        type: 'error',
        message: 'Please provide a valid administrator email address.',
      });
      return;
    }

    setResetLoading(true);
    try {
      const res = await fetch('/api/admin/reset-password-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanResetEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        if (data.resetCode) {
          setResetCode(data.resetCode);
        }
        setResetStep(2);
        setResetStatus({
          type: 'success',
          message: data.message || `Reset authorization code prepared for ${cleanResetEmail}.`,
        });
      } else {
        setResetStatus({
          type: 'error',
          message: data.error || 'Password reset request could not be processed.',
        });
      }
    } catch {
      setResetStatus({
        type: 'error',
        message: 'Authentication server error while preparing password reset request.',
      });
    } finally {
      setResetLoading(false);
    }
  };

  // Step 2: Verify Token and Set New Password
  const handleCompletePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetStatus(null);

    const cleanResetEmail = resetEmail.trim();
    const cleanToken = resetCode.trim();
    const cleanNewPass = newPassword.trim();
    const cleanConfirmPass = confirmPassword.trim();

    if (!cleanToken) {
      setResetStatus({
        type: 'error',
        message: 'Please enter the authorization reset code.',
      });
      return;
    }

    if (!cleanNewPass || cleanNewPass.length < 8) {
      setResetStatus({
        type: 'error',
        message: 'New password must be at least 8 characters long.',
      });
      return;
    }

    if (cleanNewPass !== cleanConfirmPass) {
      setResetStatus({
        type: 'error',
        message: 'Passwords do not match. Please verify both password fields.',
      });
      return;
    }

    setResetLoading(true);
    try {
      const res = await fetch('/api/admin/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanResetEmail,
          token: cleanToken,
          newPassword: cleanNewPass,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        // Direct authenticated entry if token returned
        if (data.token && data.user) {
          setAdminToken(data.token, rememberMe);
          setAdminUser(data.user, rememberMe);
          setResetStatus({
            type: 'success',
            message: 'Password successfully updated! Entering Admin Dashboard...',
          });
          setTimeout(() => {
            navigate('/admin');
          }, 700);
          return;
        }

        setResetStatus({
          type: 'success',
          message: data.message || 'Password successfully updated! You can now log in.',
        });
        setEmail(cleanResetEmail);
        setPassword(cleanNewPass);
        setTimeout(() => {
          setShowResetModal(false);
          setResetStep(1);
          setResetCode('');
          setNewPassword('');
          setConfirmPassword('');
          setResetStatus(null);
          setSuccessMessage('Password reset complete. Please sign in with your new password.');
        }, 1200);
      } else {
        setResetStatus({
          type: 'error',
          message: data.error || 'Failed to update administrator password.',
        });
      }
    } catch {
      setResetStatus({
        type: 'error',
        message: 'Authentication server error while updating password.',
      });
    } finally {
      setResetLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (resetCode) {
      navigator.clipboard.writeText(resetCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FEF0] dark:bg-[#121212] flex flex-col justify-between relative overflow-hidden py-8 px-4 sm:px-6">
      {/* Decorative Botanical Ambient Shapes */}
      <div 
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#87E64C]/10 blur-3xl pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#293B27]/5 blur-3xl pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Top Bar with Return Link */}
      <header className="max-w-4xl mx-auto w-full flex items-center justify-between pb-6 border-b border-[#E2EBDC] dark:border-[#3A3A3A]">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF] px-3.5 py-2 rounded-xl bg-white/80 dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] hover:border-[#87E64C] shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Kanti Veda Storefront</span>
        </button>

        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#5C6E5A] dark:text-[#A0AFA0]">
          <ShieldCheck className="w-4 h-4 text-[#293B27] dark:text-[#87E64C]" />
          <span>Protected Administrative Gateway</span>
        </div>
      </header>

      {/* Main Login Card Area */}
      <main className="flex-1 flex items-center justify-center my-6">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-[#242424] rounded-3xl border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-xl p-8 sm:p-10 relative">
            
            {/* Header / Emblem */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#293B27] dark:bg-[#1E1E1E] border border-transparent dark:border-[#3A3A3A] text-[#87E64C] shadow-md mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                Kanti Veda Admin Portal
              </h1>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1 font-medium">
                {isHindi ? 'Ayurveda ka anmol khazana · अधिकृत संचालन' : 'Ayurveda ka anmol khazana · Authorized Operations'}
              </p>
            </div>

            {/* Error / Success Alerts */}
            {errorMessage && (
              <div className="mb-6 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-800 dark:text-red-300 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1 font-medium">{errorMessage}</div>
              </div>
            )}

            {successMessage && (
              <div className="mb-6 p-3.5 rounded-xl bg-[#87E64C]/20 border border-[#87E64C] text-[#293B27] dark:text-[#87E64C] text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
                <div className="flex-1 font-bold">{successMessage}</div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-1.5">
                  Administrator Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5C6E5A] dark:text-[#A0AFA0]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="bansalsidhi26@gmail.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#F7FEF0]/50 dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] placeholder:text-[#8E9F8B] dark:placeholder:text-[#5C6E5A] focus:outline-none focus:ring-2 focus:ring-[#87E64C] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                    Security Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email || 'bansalsidhi26@gmail.com');
                      setShowResetModal(true);
                      setResetStep(1);
                      setResetStatus(null);
                    }}
                    className="text-[11px] font-bold text-[#293B27] dark:text-[#87E64C] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5C6E5A] dark:text-[#A0AFA0]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter administrator password"
                    required
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#F7FEF0]/50 dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] placeholder:text-[#8E9F8B] dark:placeholder:text-[#5C6E5A] focus:outline-none focus:ring-2 focus:ring-[#87E64C] focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5] focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-[#C2D4BA] dark:border-[#3A3A3A] text-[#293B27] dark:text-[#87E64C] focus:ring-[#87E64C] accent-[#293B27] dark:accent-[#87E64C]"
                  />
                  <span className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] font-medium">
                    Keep me signed in for 7 days
                  </span>
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F]" />
                    <span>Authorize & Access Admin Panel</span>
                  </>
                )}
              </button>
            </form>

            {/* Security Notice */}
            <div className="mt-8 pt-6 border-t border-[#E2EBDC] dark:border-[#3A3A3A] flex items-start gap-2.5 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
              <Info className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
              <span>
                Protected under Kanti Veda internal administrative protocol. All operations, catalog revisions, and customer dispatches are authenticated with cryptographic verification.
              </span>
            </div>

          </div>
        </div>
      </main>

      {/* Fully Functional Password Reset Modal (Two-step secure process) */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-[#242424] rounded-3xl border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => {
                setShowResetModal(false);
                setResetStep(1);
                setResetStatus(null);
              }}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#293B27] dark:bg-[#1E1E1E] text-[#87E64C] flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                  {resetStep === 1 ? 'Password Recovery' : 'Set New Password'}
                </h3>
                <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                  {resetStep === 1 
                    ? 'Request a secure administrative reset authorization' 
                    : `Enter authorization code for ${resetEmail}`}
                </p>
              </div>
            </div>

            {resetStatus && (
              <div
                className={`mb-4 p-3 rounded-xl text-xs flex items-start gap-2 ${
                  resetStatus.type === 'success'
                    ? 'bg-[#87E64C]/20 border border-[#87E64C] text-[#293B27] dark:text-[#87E64C]'
                    : 'bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300'
                }`}
              >
                {resetStatus.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                )}
                <div className="font-medium flex-1">{resetStatus.message}</div>
              </div>
            )}

            {resetStep === 1 ? (
              /* Step 1: Request Code */
              <form onSubmit={handleRequestResetCode} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-1.5">
                    Registered Administrator Email
                  </label>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="bansalsidhi26@gmail.com"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                  />
                  <p className="text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] mt-1.5">
                    A secure authorization code will be generated for verified administrator accounts.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (resetCode) setResetStep(2);
                    }}
                    className={`text-xs font-bold text-[#293B27] dark:text-[#87E64C] hover:underline cursor-pointer ${
                      !resetCode ? 'invisible' : ''
                    }`}
                  >
                    I have a code &rarr;
                  </button>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowResetModal(false)}
                      className="px-4 py-2 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] text-xs font-bold text-[#5C6E5A] dark:text-[#A0AFA0] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={resetLoading}
                      className="px-5 py-2 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold hover:bg-[#374E34] dark:hover:bg-[#78d73d] cursor-pointer flex items-center gap-1.5 disabled:opacity-60"
                    >
                      {resetLoading ? 'Checking...' : (
                        <>
                          <span>Request Reset Code</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              /* Step 2: Enter Code & New Password */
              <form onSubmit={handleCompletePasswordReset} className="space-y-3.5">
                {resetCode && (
                  <div className="p-3 rounded-xl bg-[#F7FEF0] dark:bg-[#1E1E1E] border border-[#C2D4BA] dark:border-[#3A3A3A] flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#5C6E5A] dark:text-[#A0AFA0]">Authorization Code:</div>
                      <div className="font-mono font-bold text-xs text-[#293B27] dark:text-[#87E64C]">{resetCode}</div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#293B27] dark:text-[#87E64C] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF] px-2 py-1 rounded-md bg-white dark:bg-[#242424] border border-[#E2EBDC] dark:border-[#3A3A3A] cursor-pointer"
                    >
                      {copiedCode ? <Check className="w-3 h-3 text-[#293B27] dark:text-[#87E64C]" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-1">
                    Authorization Reset Code
                  </label>
                  <input
                    type="text"
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value.toUpperCase())}
                    placeholder="e.g. KV-8F29A1B4"
                    required
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#1E1E1E] font-mono font-bold text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-1">
                    New Security Password (min 8 characters)
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new administrator password"
                      required
                      minLength={8}
                      className="w-full px-3.5 pr-10 py-2 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5]"
                    >
                      {showNewPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-type new password"
                    required
                    minLength={8}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-white dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#87E64C]"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setResetStep(1)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#293B27] dark:hover:text-[#87E64C] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Back</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowResetModal(false)}
                      className="px-3.5 py-2 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] text-xs font-bold text-[#5C6E5A] dark:text-[#A0AFA0] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={resetLoading}
                      className="px-4 py-2 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold hover:bg-[#374E34] dark:hover:bg-[#78d73d] cursor-pointer flex items-center gap-1.5 disabled:opacity-60"
                    >
                      {resetLoading ? 'Updating Password...' : 'Save & Sign In'}
                    </button>
                  </div>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="max-w-4xl mx-auto w-full text-center pt-6 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] border-t border-[#E2EBDC] dark:border-[#3A3A3A]">
        © {new Date().getFullYear()} Kantiveda Ayurved. Internal Administrator Portal · All Rights Reserved.
      </footer>
    </div>
  );
};
