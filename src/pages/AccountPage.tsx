import React, { useState, useEffect } from 'react';
import { useAccount, mapFirebaseAuthError } from '../context/AccountContext';
import { useNavigation } from '../context/NavigationContext';
import { useLanguage } from '../context/LanguageContext';
import { BackToHome } from '../components/common/BackToHome';
import {
  User,
  Package,
  MapPin,
  LogOut,
  Plus,
  Trash2,
  ChevronRight,
  Truck,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Mail,
  Phone,
  Lock,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';

type AuthMode = 'signin' | 'signup' | 'forgot';

interface SignUpErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

interface SignInErrors {
  email?: string;
  password?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^(?:\+?91|0)?[6-9]\d{9}$/;
const INTERNATIONAL_PHONE_REGEX = /^\+[1-9]\d{9,14}$/;

function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 24) return false;
  const compact = trimmed.replace(/[\s\-().]/g, '');
  // Indian mobile numbers (with or without +91 / 91 / 0 prefix)
  if (!compact.startsWith('+') || compact.startsWith('+91')) {
    return INDIAN_MOBILE_REGEX.test(compact);
  }
  // International phone numbers (E.164 format, 10 to 15 digits)
  return INTERNATIONAL_PHONE_REGEX.test(compact);
}

export const AccountPage: React.FC = () => {
  const {
    user,
    authLoading,
    addresses,
    orders,
    signUpWithEmail,
    signInWithEmail,
    requestPasswordReset,
    logout,
    saveAddress,
    deleteAddress,
  } = useAccount();
  const { navigate } = useNavigation();
  const { isHindi } = useLanguage();

  // Dashboard Tab State
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders');

  // Address Form State
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newFullName, setNewFullName] = useState(user.fullName || '');
  const [newPhone, setNewPhone] = useState(user.phone || '');
  const [newLine1, setNewLine1] = useState('');
  const [newLine2, setNewLine2] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('Delhi');
  const [newPincode, setNewPincode] = useState('');

  // Auth View State
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [dashboardNotice, setDashboardNotice] = useState<string | null>(null);

  // Sign In Fields
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [signInErrors, setSignInErrors] = useState<SignInErrors>({});

  // Sign Up Fields (All 5 Compulsory)
  const [signUpFullName, setSignUpFullName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPhone, setSignUpPhone] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignUpConfirmPassword, setShowSignUpConfirmPassword] = useState(false);
  const [signUpErrors, setSignUpErrors] = useState<SignUpErrors>({});

  // Forgot Password Field
  const [resetEmail, setResetEmail] = useState('');
  const [resetEmailError, setResetEmailError] = useState<string | null>(null);

  // Sync address defaults when Firebase Auth hydrates customer profile
  useEffect(() => {
    setNewFullName(user.fullName || '');
    setNewPhone(user.phone || '');
  }, [user.fullName, user.phone]);

  const switchAuthMode = (mode: AuthMode) => {
    setAuthMode(mode);
    setAuthError(null);
    setAuthSuccess(null);
    setSignInErrors({});
    setSignUpErrors({});
    setResetEmailError(null);
    setShowSignInPassword(false);
    setShowSignUpPassword(false);
    setShowSignUpConfirmPassword(false);
    if (mode === 'forgot' && signInEmail.trim() && !resetEmail.trim()) {
      setResetEmail(signInEmail.trim());
    }
  };

  const validateSignIn = (): boolean => {
    const errors: SignInErrors = {};
    if (!signInEmail.trim()) {
      errors.email = isHindi ? 'ईमेल पता आवश्यक है।' : 'Email address is required.';
    } else if (!isValidEmail(signInEmail)) {
      errors.email = isHindi
        ? 'कृपया एक मान्य ईमेल पता दर्ज करें।'
        : 'Please enter a valid email address.';
    }

    if (!signInPassword) {
      errors.password = isHindi ? 'पासवर्ड आवश्यक है।' : 'Password is required.';
    }

    setSignInErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateSignUp = (): boolean => {
    const errors: SignUpErrors = {};
    const trimmedName = signUpFullName.trim();
    const trimmedEmail = signUpEmail.trim();
    const trimmedPhone = signUpPhone.trim();

    if (!trimmedName) {
      errors.fullName = isHindi ? 'पूरा नाम अनिवार्य है।' : 'Full name is required.';
    } else if (trimmedName.length < 2) {
      errors.fullName = isHindi
        ? 'पूरा नाम कम से कम 2 अक्षरों का होना चाहिए।'
        : 'Full name must be at least 2 characters.';
    } else if (trimmedName.length > 120) {
      errors.fullName = isHindi
        ? 'पूरा नाम 120 अक्षरों से अधिक नहीं हो सकता।'
        : 'Full name must be under 120 characters.';
    }

    if (!trimmedEmail) {
      errors.email = isHindi ? 'ईमेल पता अनिवार्य है।' : 'Email address is required.';
    } else if (!isValidEmail(trimmedEmail)) {
      errors.email = isHindi
        ? 'कृपया एक मान्य ईमेल पता दर्ज करें (जैसे name@example.com)।'
        : 'Please enter a valid email address (e.g., name@example.com).';
    }

    if (!trimmedPhone) {
      errors.phone = isHindi ? 'फ़ोन नंबर अनिवार्य है।' : 'Phone number is required.';
    } else if (!isValidPhoneNumber(trimmedPhone)) {
      errors.phone = isHindi
        ? 'कृपया एक मान्य 10-अंकीय भारतीय मोबाइल नंबर (जैसे +91 9876543210) या अंतर्राष्ट्रीय नंबर दर्ज करें।'
        : 'Please enter a valid 10-digit Indian mobile number (e.g., +91 9876543210) or valid international number.';
    }

    if (!signUpPassword) {
      errors.password = isHindi ? 'पासवर्ड अनिवार्य है।' : 'Password is required.';
    } else if (signUpPassword.length < 6) {
      errors.password = isHindi
        ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
        : 'Password must be at least 6 characters long.';
    }

    if (!signUpConfirmPassword) {
      errors.confirmPassword = isHindi
        ? 'कृपया अपने पासवर्ड की पुष्टि करें।'
        : 'Please confirm your password.';
    } else if (signUpConfirmPassword !== signUpPassword) {
      errors.confirmPassword = isHindi
        ? 'पासवर्ड और कन्फर्म पासवर्ड मेल नहीं खाते।'
        : 'Password and Confirm Password do not match.';
    }

    setSignUpErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setAuthError(null);
    setAuthSuccess(null);

    if (!validateSignIn()) return;

    setIsSubmitting(true);
    try {
      await signInWithEmail(signInEmail, signInPassword);
      setSignInPassword('');
      setDashboardNotice(
        isHindi
          ? 'वापसी पर स्वागत है! आप सफलतापूर्वक साइन इन हो गए हैं।'
          : 'Welcome back! You have signed in successfully.'
      );
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err, isHindi));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setAuthError(null);
    setAuthSuccess(null);

    if (!validateSignUp()) return;

    setIsSubmitting(true);
    try {
      const result = await signUpWithEmail({
        fullName: signUpFullName,
        email: signUpEmail,
        phone: signUpPhone,
        password: signUpPassword,
      });

      setSignUpPassword('');
      setSignUpConfirmPassword('');

      if (result.firestoreSynced) {
        setDashboardNotice(
          isHindi
            ? 'आपका कांति वेदा खाता सफलतापूर्वक बन गया है और आपकी प्रोफ़ाइल सहेज ली गई है।'
            : 'Your Kanti Veda account has been created and your profile has been saved.'
        );
      } else {
        setDashboardNotice(
          isHindi
            ? 'आपका खाता सफलतापूर्वक बन गया है! आपकी प्रोफ़ाइल स्थानीय रूप से सहेजी गई है।'
            : 'Your account has been created successfully! Welcome to Kanti Veda.'
        );
      }
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err, isHindi));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setAuthError(null);
    setAuthSuccess(null);
    setResetEmailError(null);

    const trimmedEmail = resetEmail.trim();
    if (!trimmedEmail) {
      setResetEmailError(isHindi ? 'ईमेल पता आवश्यक है।' : 'Email address is required.');
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setResetEmailError(
        isHindi ? 'कृपया एक मान्य ईमेल पता दर्ज करें।' : 'Please enter a valid email address.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await requestPasswordReset(trimmedEmail);
      setAuthSuccess(
        isHindi
          ? `${trimmedEmail} पर पासवर्ड रीसेट लिंक भेज दिया गया है। कृपया अपना इनबॉक्स या स्पैम फ़ोल्डर जांचें।`
          : `A password reset link has been sent to ${trimmedEmail}. Please check your inbox and spam folder.`
      );
    } catch (err) {
      setAuthError(mapFirebaseAuthError(err, isHindi));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setDashboardNotice(null);
    await logout();
    setAuthMode('signin');
    setAuthSuccess(
      isHindi ? 'आप सफलतापूर्वक साइन आउट हो गए हैं।' : 'You have been signed out successfully.'
    );
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName || !newLine1 || !newCity || !newPincode) return;

    saveAddress({
      fullName: newFullName,
      phone: newPhone,
      addressLine1: newLine1,
      addressLine2: newLine2,
      city: newCity,
      state: newState,
      pincode: newPincode,
    });

    setIsAddingAddress(false);
    setNewLine1('');
    setNewLine2('');
    setNewCity('');
    setNewPincode('');
  };

  if (authLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-20 max-w-md flex flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#293B27] dark:text-[#87E64C]" />
        <p className="text-xs font-medium text-[#5C6E5A] dark:text-[#A3B89E]">
          {isHindi ? 'आपका खाता लोड हो रहा है...' : 'Checking your account session...'}
        </p>
      </div>
    );
  }

  if (!user.isLoggedIn) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 max-w-md space-y-6">
        <div className="flex justify-start">
          <BackToHome variant="subtle" />
        </div>

        <div className="text-center space-y-2">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#293B27] dark:text-[#87E64C]">
            Kantiveda Ayurved
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
            {authMode === 'signin'
              ? isHindi
                ? 'ग्राहक साइन इन'
                : 'Customer Sign In'
              : authMode === 'signup'
              ? isHindi
                ? 'नया खाता बनाएं'
                : 'Create Your Account'
              : isHindi
              ? 'पासवर्ड रीसेट करें'
              : 'Reset Your Password'}
          </h1>
          <p className="text-xs text-[#5C6E5A] dark:text-[#A3B89E] leading-relaxed">
            {authMode === 'signin'
              ? isHindi
                ? 'अपने सहेजे गए पते देखें, ऑर्डर ट्रैक करें और अपना कांति वेदा खाता प्रबंधित करें।'
                : 'Access your saved addresses, track recent orders, and manage your Kanti Veda account.'
              : authMode === 'signup'
              ? isHindi
                ? 'प्रामाणिक आयुर्वेदिक कल्याण उत्पादों और त्वरित ऑर्डर के लिए कांति वेदा से जुड़ें।'
                : 'Join Kanti Veda for faster checkout, saved addresses, and easy order tracking.'
              : isHindi
              ? 'अपना पंजीकृत ईमेल पता दर्ज करें और हम आपको पासवर्ड रीसेट लिंक भेजेंगे।'
              : 'Enter your registered email address and we will send you a password reset link.'}
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1B1F1A] border border-[#E2EBDC] dark:border-[#2E3B2B] shadow-sm space-y-5">
          {/* Sign In / Sign Up Tab Switcher */}
          {authMode !== 'forgot' && (
            <div
              role="tablist"
              aria-label={isHindi ? 'प्रमाणीकरण विकल्प' : 'Authentication options'}
              className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F2F9EC] dark:bg-[#121712] border border-[#E2EBDC] dark:border-[#2E3B2B]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={authMode === 'signin'}
                disabled={isSubmitting}
                onClick={() => switchAuthMode('signin')}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  authMode === 'signin'
                    ? 'bg-[#293B27] text-white shadow-xs'
                    : 'text-[#5C6E5A] dark:text-[#A3B89E] hover:text-[#293B27] dark:hover:text-white'
                }`}
              >
                {isHindi ? 'साइन इन' : 'Sign In'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMode === 'signup'}
                disabled={isSubmitting}
                onClick={() => switchAuthMode('signup')}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  authMode === 'signup'
                    ? 'bg-[#293B27] text-white shadow-xs'
                    : 'text-[#5C6E5A] dark:text-[#A3B89E] hover:text-[#293B27] dark:hover:text-white'
                }`}
              >
                {isHindi ? 'साइन अप' : 'Sign Up'}
              </button>
            </div>
          )}

          {/* Global Auth Error / Success Banners */}
          {authError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 text-xs leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {authSuccess && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F2F9EC] dark:bg-[#1E2E1C] border border-[#87E64C]/60 text-[#293B27] dark:text-[#C8F5A8] text-xs leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#293B27] dark:text-[#87E64C]" />
              <span>{authSuccess}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {authMode === 'signin' && (
            <form onSubmit={handleSignInSubmit} noValidate className="space-y-4 text-xs">
              <div>
                <label
                  htmlFor="kv-signin-email"
                  className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold mb-1.5"
                >
                  {isHindi ? 'ईमेल पता' : 'Email Address'} <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-signin-email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(signInErrors.email)}
                    disabled={isSubmitting}
                    value={signInEmail}
                    onChange={(e) => {
                      setSignInEmail(e.target.value);
                      if (signInErrors.email) {
                        setSignInErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="customer@example.com"
                    className={`w-full pl-9 pr-3 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      signInErrors.email
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                </div>
                {signInErrors.email && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {signInErrors.email}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="kv-signin-password"
                    className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold"
                  >
                    {isHindi ? 'पासवर्ड' : 'Password'} <span className="text-red-600">*</span>
                  </label>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => switchAuthMode('forgot')}
                    className="text-[11px] font-semibold text-[#293B27] dark:text-[#87E64C] hover:underline"
                  >
                    {isHindi ? 'पासवर्ड भूल गए?' : 'Forgot Password?'}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-signin-password"
                    type={showSignInPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(signInErrors.password)}
                    disabled={isSubmitting}
                    value={signInPassword}
                    onChange={(e) => {
                      setSignInPassword(e.target.value);
                      if (signInErrors.password) {
                        setSignInErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    placeholder={isHindi ? 'अपना पासवर्ड दर्ज करें' : 'Enter your password'}
                    className={`w-full pl-9 pr-10 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      signInErrors.password
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignInPassword((prev) => !prev)}
                    aria-label={showSignInPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C6E5A] hover:text-[#293B27] dark:hover:text-[#87E64C]"
                  >
                    {showSignInPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {signInErrors.password && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {signInErrors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-[#293B27] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#374E34] disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isHindi ? 'साइन इन हो रहा है...' : 'Signing In...'}</span>
                  </>
                ) : (
                  <span>{isHindi ? 'साइन इन करें' : 'Sign In'}</span>
                )}
              </button>

              <p className="text-center text-[#5C6E5A] dark:text-[#A3B89E] pt-1">
                {isHindi ? 'कांति वेदा पर नए हैं?' : 'New to Kanti Veda?'}{' '}
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => switchAuthMode('signup')}
                  className="font-bold text-[#293B27] dark:text-[#87E64C] hover:underline"
                >
                  {isHindi ? 'नया खाता बनाएं' : 'Create an account'}
                </button>
              </p>
            </form>
          )}

          {/* SIGN UP FORM — ALL 5 FIELDS COMPULSORY */}
          {authMode === 'signup' && (
            <form onSubmit={handleSignUpSubmit} noValidate className="space-y-4 text-xs">
              <div>
                <label
                  htmlFor="kv-signup-name"
                  className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold mb-1.5"
                >
                  {isHindi ? 'पूरा नाम' : 'Full Name'} <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-signup-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(signUpErrors.fullName)}
                    disabled={isSubmitting}
                    value={signUpFullName}
                    onChange={(e) => {
                      setSignUpFullName(e.target.value);
                      if (signUpErrors.fullName) {
                        setSignUpErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder={isHindi ? 'अपना पूरा नाम दर्ज करें' : 'Enter your full name'}
                    className={`w-full pl-9 pr-3 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      signUpErrors.fullName
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                </div>
                {signUpErrors.fullName && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {signUpErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kv-signup-email"
                  className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold mb-1.5"
                >
                  {isHindi ? 'ईमेल पता' : 'Email Address'} <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-signup-email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(signUpErrors.email)}
                    disabled={isSubmitting}
                    value={signUpEmail}
                    onChange={(e) => {
                      setSignUpEmail(e.target.value);
                      if (signUpErrors.email) {
                        setSignUpErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="customer@example.com"
                    className={`w-full pl-9 pr-3 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      signUpErrors.email
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                </div>
                {signUpErrors.email && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {signUpErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kv-signup-phone"
                  className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold mb-1.5"
                >
                  {isHindi ? 'फ़ोन नंबर' : 'Phone Number'} <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-signup-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(signUpErrors.phone)}
                    disabled={isSubmitting}
                    value={signUpPhone}
                    onChange={(e) => {
                      setSignUpPhone(e.target.value);
                      if (signUpErrors.phone) {
                        setSignUpErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="+91 9876543210"
                    className={`w-full pl-9 pr-3 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      signUpErrors.phone
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                </div>
                {signUpErrors.phone && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {signUpErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kv-signup-password"
                  className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold mb-1.5"
                >
                  {isHindi ? 'पासवर्ड' : 'Password'} <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-signup-password"
                    type={showSignUpPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(signUpErrors.password)}
                    disabled={isSubmitting}
                    value={signUpPassword}
                    onChange={(e) => {
                      setSignUpPassword(e.target.value);
                      if (signUpErrors.password) {
                        setSignUpErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    placeholder={isHindi ? 'कम से कम 6 अक्षर' : 'Minimum 6 characters'}
                    className={`w-full pl-9 pr-10 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      signUpErrors.password
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignUpPassword((prev) => !prev)}
                    aria-label={showSignUpPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C6E5A] hover:text-[#293B27] dark:hover:text-[#87E64C]"
                  >
                    {showSignUpPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {signUpErrors.password && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {signUpErrors.password}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="kv-signup-confirm-password"
                  className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold mb-1.5"
                >
                  {isHindi ? 'पासवर्ड की पुष्टि करें' : 'Confirm Password'}{' '}
                  <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-signup-confirm-password"
                    type={showSignUpConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(signUpErrors.confirmPassword)}
                    disabled={isSubmitting}
                    value={signUpConfirmPassword}
                    onChange={(e) => {
                      setSignUpConfirmPassword(e.target.value);
                      if (signUpErrors.confirmPassword) {
                        setSignUpErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                      }
                    }}
                    placeholder={isHindi ? 'पासवर्ड दोबारा दर्ज करें' : 'Re-enter your password'}
                    className={`w-full pl-9 pr-10 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      signUpErrors.confirmPassword
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignUpConfirmPassword((prev) => !prev)}
                    aria-label={
                      showSignUpConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C6E5A] hover:text-[#293B27] dark:hover:text-[#87E64C]"
                  >
                    {showSignUpConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {signUpErrors.confirmPassword && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {signUpErrors.confirmPassword}
                  </p>
                )}
              </div>

              <p className="text-[11px] text-[#5C6E5A] dark:text-[#A3B89E] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#293B27] dark:text-[#87E64C] shrink-0" />
                <span>
                  {isHindi
                    ? 'सभी फ़ील्ड अनिवार्य हैं। आपका विवरण सुरक्षित रूप से एन्क्रिप्ट किया जाता है।'
                    : 'All fields are mandatory. Your account is secured with Firebase Authentication.'}
                </span>
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-[#293B27] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#374E34] disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isHindi ? 'खाता बनाया जा रहा है...' : 'Creating Account...'}</span>
                  </>
                ) : (
                  <span>{isHindi ? 'खाता बनाएं' : 'Create Account'}</span>
                )}
              </button>

              <p className="text-center text-[#5C6E5A] dark:text-[#A3B89E] pt-1">
                {isHindi ? 'पहले से खाता है?' : 'Already have an account?'}{' '}
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => switchAuthMode('signin')}
                  className="font-bold text-[#293B27] dark:text-[#87E64C] hover:underline"
                >
                  {isHindi ? 'साइन इन करें' : 'Sign In'}
                </button>
              </p>
            </form>
          )}

          {/* FORGOT PASSWORD FORM */}
          {authMode === 'forgot' && (
            <form onSubmit={handlePasswordResetSubmit} noValidate className="space-y-4 text-xs">
              <div>
                <label
                  htmlFor="kv-reset-email"
                  className="block text-[#1F1F1F] dark:text-[#EAEFEA] font-semibold mb-1.5"
                >
                  {isHindi ? 'पंजीकृत ईमेल पता' : 'Registered Email Address'}{' '}
                  <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#5C6E5A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="kv-reset-email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(resetEmailError)}
                    disabled={isSubmitting}
                    value={resetEmail}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      if (resetEmailError) setResetEmailError(null);
                    }}
                    placeholder="customer@example.com"
                    className={`w-full pl-9 pr-3 py-2.5 border rounded-lg focus:outline-none bg-[#FAFDF7] dark:bg-[#131713] text-[#1F1F1F] dark:text-[#F5F5F5] transition-colors ${
                      resetEmailError
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E2EBDC] dark:border-[#2E3B2B] focus:border-[#293B27] dark:focus:border-[#87E64C]'
                    }`}
                  />
                </div>
                {resetEmailError && (
                  <p className="mt-1 text-[11px] text-red-600 dark:text-red-400">
                    {resetEmailError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-[#293B27] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#374E34] disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isHindi ? 'भेजा जा रहा है...' : 'Sending Reset Link...'}</span>
                  </>
                ) : (
                  <span>{isHindi ? 'रीसेट लिंक भेजें' : 'Send Reset Link'}</span>
                )}
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => switchAuthMode('signin')}
                className="w-full py-2 text-xs font-semibold text-[#5C6E5A] dark:text-[#A3B89E] hover:text-[#293B27] dark:hover:text-[#87E64C] flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isHindi ? 'साइन इन पर वापस जाएं' : 'Back to Sign In'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      {/* Breadcrumb & Back to Home */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <nav className="flex items-center gap-1.5 text-xs text-[#5C6E5A]" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')} className="hover:text-[#293B27]">Home</button>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2D4BA]" />
          <span className="text-[#1F1F1F] font-semibold">My Account</span>
        </nav>
        <BackToHome variant="button" />
      </div>

      {/* Post-Auth Success Banner */}
      {dashboardNotice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#F2F9EC] border border-[#87E64C]/60 text-[#293B27] text-xs"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#293B27]" />
            <span className="font-medium">{dashboardNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setDashboardNotice(null)}
            className="text-[11px] font-semibold underline hover:opacity-80 shrink-0"
          >
            {isHindi ? 'बंद करें' : 'Dismiss'}
          </button>
        </div>
      )}

      {/* Account Hero Bar */}
      <div className="bg-white border border-[#E2EBDC] rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-14 h-14 rounded-full bg-[#F2F9EC] text-[#293B27] flex items-center justify-center font-serif text-xl font-bold border border-[#E2EBDC]">
            {user.fullName ? user.fullName[0].toUpperCase() : 'K'}
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-[#1F1F1F]">
              Namaste, {user.fullName || 'Valued Customer'}
            </h1>
            <p className="text-xs text-[#5C6E5A]">
              {user.email}
              {user.phone ? ` · ${user.phone}` : ''}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg border border-[#E2EBDC] text-xs text-red-600 hover:bg-red-50 transition-colors flex items-center gap-1.5"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#293B27] text-white shadow-xs'
                : 'text-[#1F1F1F] hover:bg-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              <span>Orders & Invoices</span>
            </div>
            <span className="text-[11px] opacity-75">{orders.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'addresses'
                ? 'bg-[#293B27] text-white shadow-xs'
                : 'text-[#1F1F1F] hover:bg-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Saved Addresses</span>
            </div>
            <span className="text-[11px] opacity-75">{addresses.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
              activeTab === 'profile'
                ? 'bg-[#293B27] text-white shadow-xs'
                : 'text-[#1F1F1F] hover:bg-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Profile Settings</span>
            </div>
          </button>
        </aside>

        {/* Content Pane */}
        <div className="lg:col-span-9 space-y-6">
          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                Order History & Status
              </h3>

              {orders.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white border border-[#E2EBDC] text-center space-y-3">
                  <Package className="w-10 h-10 text-[#C2D4BA] mx-auto" />
                  <p className="text-xs text-[#5C6E5A]">You have not placed any orders yet.</p>
                  <button
                    onClick={() => navigate('/shop')}
                    className="px-4 py-2 rounded-lg bg-[#293B27] text-white text-xs font-semibold"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 rounded-2xl bg-white border border-[#E2EBDC] shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E2EBDC] pb-3 gap-2 text-xs">
                      <div>
                        <span className="font-semibold text-[#1F1F1F]">Order {order.orderNumber}</span>
                        <span className="text-[#5C6E5A] block sm:inline sm:ml-2">
                          Placed on {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#87E64C]/20 text-[#293B27] font-semibold text-[11px] flex items-center gap-1">
                          <Truck className="w-3 h-3 text-[#293B27]" />
                          <span>{order.status}</span>
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[#5C6E5A]">
                          <span>
                            {item.product.name} × <strong>{item.quantity}</strong>
                          </span>
                          <span className="text-[#1F1F1F] font-semibold tabular-nums">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E2EBDC] flex items-center justify-between text-xs">
                      <span className="text-[#5C6E5A]">
                        Paid via <strong className="uppercase">{order.paymentMethod}</strong>
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#1F1F1F] tabular-nums">
                          Total: ₹{order.total}
                        </span>
                        <button
                          onClick={() => navigate(`/order-confirmation/${order.orderNumber}`)}
                          className="text-[#293B27] font-semibold hover:underline"
                        >
                          View Receipt →
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                  Saved Delivery Addresses
                </h3>
                <button
                  onClick={() => setIsAddingAddress(!isAddingAddress)}
                  className="px-3 py-1.5 rounded-lg bg-[#293B27] text-white text-xs font-semibold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {/* Add Address Form Modal / Box */}
              {isAddingAddress && (
                <form
                  onSubmit={handleSaveAddress}
                  className="p-5 rounded-2xl bg-white border border-[#293B27] shadow-sm space-y-3 text-xs"
                >
                  <h4 className="font-bold text-[#1F1F1F]">Add Delivery Address</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newFullName}
                        onChange={(e) => setNewFullName(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Phone</label>
                      <input
                        type="tel"
                        required
                        value={newPhone}
                        onChange={(e) => setNewPhone(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Address Line 1</label>
                      <input
                        type="text"
                        required
                        value={newLine1}
                        onChange={(e) => setNewLine1(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Address Line 2</label>
                      <input
                        type="text"
                        value={newLine2}
                        onChange={(e) => setNewLine2(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-[#1F1F1F] font-semibold mb-1">Pincode</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={newPincode}
                        onChange={(e) => setNewPincode(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-[#E2EBDC] rounded-md"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#293B27] text-white rounded-lg font-semibold"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddingAddress(false)}
                      className="px-4 py-2 border border-[#E2EBDC] rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 rounded-xl bg-white border border-[#E2EBDC] space-y-1.5 text-xs relative"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="font-semibold text-[#1F1F1F]">{addr.fullName}</strong>
                      {addresses.length > 1 && (
                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="text-[#5C6E5A] hover:text-red-600"
                          title="Delete address"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-[#5C6E5A]">{addr.addressLine1}</p>
                    {addr.addressLine2 && <p className="text-[#5C6E5A]">{addr.addressLine2}</p>}
                    <p className="text-[#5C6E5A]">
                      {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <p className="text-[#5C6E5A]">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="p-6 rounded-2xl bg-white border border-[#E2EBDC] space-y-4 text-xs">
              <h3 className="text-base font-serif font-bold text-[#1F1F1F]">
                Customer Profile Information
              </h3>
              <div className="space-y-3 max-w-md">
                <div>
                  <span className="text-[#5C6E5A] block">Full Name:</span>
                  <strong className="text-[#1F1F1F] text-sm">
                    {user.fullName || (isHindi ? 'ग्राहक' : 'Valued Customer')}
                  </strong>
                </div>
                <div>
                  <span className="text-[#5C6E5A] block">Primary Email:</span>
                  <strong className="text-[#1F1F1F] text-sm">{user.email}</strong>
                </div>
                <div>
                  <span className="text-[#5C6E5A] block">Contact Number:</span>
                  <strong className="text-[#1F1F1F] text-sm">
                    {user.phone || (isHindi ? 'प्रदान नहीं किया गया' : 'Not provided')}
                  </strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
