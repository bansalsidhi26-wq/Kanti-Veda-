import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import {
  getAdminToken,
  setAdminToken,
  setAdminUser,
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
} from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();

  // Setup status (supports one-time first-run claim when ADMIN_PASSWORD is not configured)
  const [checkingSetup, setCheckingSetup] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);

  // Form Inputs
  const [email, setEmail] = useState('bansalsidhi26@gmail.com');
  const [password, setPassword] = useState('');
  const [confirmSetupPassword, setConfirmSetupPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Status Indicators
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Recovery Guidance Modal
  const [showRecoveryInfo, setShowRecoveryInfo] = useState(false);

  // Check existing session and first-run setup status on mount
  useEffect(() => {
    let active = true;
    const token = getAdminToken();
    if (token) {
      fetch('/api/admin/verify', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => {
          if (res.ok && active) {
            navigate('/admin');
          }
        })
        .catch(() => {});
    }

    fetch('/api/admin/setup-status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setSetupRequired(Boolean(data.setupRequired));
        if (typeof data.adminEmail === 'string' && data.adminEmail.trim()) {
          setEmail(data.adminEmail);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setCheckingSetup(false);
      });

    return () => {
      active = false;
    };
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
        setAdminToken(data.token);
        setAdminUser(data.user);
        setPassword('');
        setSuccessMessage(
          `Authentication successful! Welcome, ${data.user?.fullName || 'Administrator'}.`
        );

        setTimeout(() => {
          navigate('/admin');
        }, 400);
      } else {
        if (data.setupRequired) {
          setSetupRequired(true);
        }
        setErrorMessage(
          data.error || 'Authentication rejected. Please verify your credentials.'
        );
      }
    } catch {
      setErrorMessage(
        'Authentication server unreachable. Please verify the server is running and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanConfirm = confirmSetupPassword.trim();

    if (!cleanEmail) {
      setErrorMessage('Please enter your administrator email address.');
      return;
    }
    if (cleanPassword.length < 8) {
      setErrorMessage('Security password must be at least 8 characters long.');
      return;
    }
    if (cleanPassword !== cleanConfirm) {
      setErrorMessage('Passwords do not match. Please verify both fields.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          password: cleanPassword,
        }),
      });

      const data = await response.json();
      if (response.ok && data.token) {
        setAdminToken(data.token);
        setAdminUser(data.user);
        setPassword('');
        setConfirmSetupPassword('');
        setSetupRequired(false);
        setSuccessMessage('Administrator password configured securely! Entering Admin Panel...');
        setTimeout(() => {
          navigate('/admin');
        }, 500);
      } else {
        setErrorMessage(data.error || 'Unable to save administrator credentials.');
      }
    } catch {
      setErrorMessage('Authentication server unreachable. Please try again.');
    } finally {
      setIsLoading(false);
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
                {setupRequired ? 'Set Up Admin Access' : 'Kanti Veda Admin Portal'}
              </h1>
              <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1 font-medium">
                {setupRequired
                  ? 'First-run administrator credential setup'
                  : isHindi
                  ? 'Ayurveda ka anmol khazana · अधिकृत संचालन'
                  : 'Ayurveda ka anmol khazana · Authorized Operations'}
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

            {checkingSetup ? (
              <div className="py-10 flex flex-col items-center justify-center gap-3 text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                <div className="w-6 h-6 border-2 border-[#293B27]/20 border-t-[#293B27] dark:border-[#87E64C]/20 dark:border-t-[#87E64C] rounded-full animate-spin" />
                <span>Checking administrator gateway status...</span>
              </div>
            ) : setupRequired ? (
              /* One-time First-Run Admin Claim Form */
              <form onSubmit={handleFirstRunSetup} className="space-y-5">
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
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#F7FEF0]/50 dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#87E64C] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-1.5">
                    Create Security Password (min 8 characters)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5C6E5A] dark:text-[#A0AFA0]">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Choose a strong administrator password"
                      required
                      minLength={8}
                      className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#F7FEF0]/50 dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#87E64C] focus:border-transparent transition-all"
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

                <div>
                  <label className="block text-xs font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-1.5">
                    Confirm Security Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5C6E5A] dark:text-[#A0AFA0]">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmSetupPassword}
                      onChange={(e) => setConfirmSetupPassword(e.target.value)}
                      placeholder="Re-enter administrator password"
                      required
                      minLength={8}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2EBDC] dark:border-[#3A3A3A] bg-[#F7FEF0]/50 dark:bg-[#1E1E1E] text-xs text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:ring-2 focus:ring-[#87E64C] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold hover:bg-[#374E34] dark:hover:bg-[#78d73d] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#87E64C] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Securing Credentials...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4 text-[#87E64C] dark:text-[#1F1F1F]" />
                      <span>Claim Admin Access</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Standard Admin Login Form */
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
                      onClick={() => setShowRecoveryInfo(true)}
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
            )}

            {/* Security Notice */}
            <div className="mt-8 pt-6 border-t border-[#E2EBDC] dark:border-[#3A3A3A] flex items-start gap-2.5 text-[11px] text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed">
              <Info className="w-4 h-4 text-[#293B27] dark:text-[#87E64C] shrink-0 mt-0.5" />
              <span>
                Protected under Kanti Veda internal administrative protocol. Credentials are verified exclusively on the server using salted cryptographic hashing.
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Secure Password Recovery Guidance Modal */}
      {showRecoveryInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-[#242424] rounded-3xl border border-[#E2EBDC] dark:border-[#3A3A3A] shadow-2xl p-6 sm:p-8 relative space-y-4">
            <button
              type="button"
              onClick={() => setShowRecoveryInfo(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#5C6E5A] dark:text-[#A0AFA0] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5] hover:bg-[#F7FEF0] dark:hover:bg-[#1E1E1E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#293B27] dark:bg-[#1E1E1E] text-[#87E64C] flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                  Administrator Password Recovery
                </h3>
                <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0]">
                  Server-managed credential protection
                </p>
              </div>
            </div>

            <p className="text-xs text-[#3A4D38] dark:text-[#D4E4CF] leading-relaxed">
              To prevent unauthorized access, administrator passwords cannot be reset directly from the browser. To reset or override your password, set{' '}
              <span className="font-mono font-semibold text-[#293B27] dark:text-[#87E64C]">
                ADMIN_PASSWORD
              </span>{' '}
              (and optionally{' '}
              <span className="font-mono font-semibold text-[#293B27] dark:text-[#87E64C]">
                ADMIN_EMAIL
              </span>
              ) in your project&apos;s <strong>Settings → Secrets</strong> panel and restart the server.
            </p>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowRecoveryInfo(false)}
                className="px-5 py-2 rounded-xl bg-[#293B27] dark:bg-[#87E64C] text-white dark:text-[#1F1F1F] text-xs font-bold hover:bg-[#374E34] dark:hover:bg-[#78d73d] cursor-pointer"
              >
                Got It
              </button>
            </div>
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

