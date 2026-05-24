import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, ShieldAlert, Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  // Password requirements state
  const [passRequirements, setPassRequirements] = useState({
    length: false,
    uppercase: false,
    number: false,
    special: false
  });
  const [strengthScore, setStrengthScore] = useState(0);

  // Monitor password changes to check strength in real-time
  useEffect(() => {
    const pwd = formData.password;
    const reqs = {
      length: pwd.length >= 6,
      uppercase: /[A-Z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[^A-Za-z0-9]/.test(pwd)
    };

    setPassRequirements(reqs);

    // Calculate strength score
    let score = 0;
    if (pwd) {
      if (reqs.length) score += 1;
      if (reqs.uppercase) score += 1;
      if (reqs.number) score += 1;
      if (reqs.special) score += 1;
    }
    setStrengthScore(score);
  }, [formData.password]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  const validate = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      tempErrors.name = 'Full name is required';
    }

    if (!formData.email) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (strengthScore < 3) {
      tempErrors.password = 'Please meet at least 3 password strength criteria';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setServerError('');

    const result = await signup(formData.name, formData.email, formData.password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setServerError(result.error || 'Registration failed. Please try again.');
    }
    setIsSubmitting(false);
  };

  // Helper properties for strength indicator UI
  const strengthLabels = ['Empty', 'Very Weak', 'Weak', 'Fair', 'Strong'];
  const strengthColors = [
    'bg-slate-200 dark:bg-slate-800',
    'bg-red-500',
    'bg-orange-500',
    'bg-amber-500',
    'bg-emerald-500'
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
      <div className="w-full max-w-[460px] glass border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-8 sm:p-10 shadow-xl dark:shadow-2xl dark:shadow-slate-950/50 glow-primary animate-slide-up">
        {/* Header Branding */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand-600/10 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4 ring-8 ring-brand-500/5">
            <UserPlus size={24} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 m-0 leading-tight">
            Create an account
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-2">
            Secure your credentials and sign up in seconds
          </p>
        </div>

        {/* Server Errors Alert Card */}
        {serverError && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 flex items-start gap-3 text-sm animate-slide-up">
            <ShieldAlert size={18} className="shrink-0 mt-0.5" />
            <span className="font-semibold leading-relaxed">{serverError}</span>
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input
            label="Full Name"
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            icon={User}
            required
            autoComplete="name"
          />

          <Input
            label="Email Address"
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            icon={Mail}
            required
            autoComplete="email"
          />

          <Input
            label="Password"
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            icon={Lock}
            required
            autoComplete="new-password"
          />

          {/* Dynamic Strength Indicator Meter */}
          {formData.password && (
            <div className="flex flex-col gap-3 p-4 rounded-2xl border border-slate-100 dark:border-slate-900 bg-slate-50/55 dark:bg-slate-950/20 animate-slide-up">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Password Strength:</span>
                <span className={`font-bold ${strengthScore >= 3 ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {strengthLabels[strengthScore]}
                </span>
              </div>
              
              {/* Score Bar */}
              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex gap-0.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`flex-1 h-full rounded-full transition-all duration-300 ${
                      strengthScore >= step ? strengthColors[strengthScore] : 'bg-transparent'
                    }`}
                  />
                ))}
              </div>

              {/* Requirement Bullet Checklist */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-1">
                <div className="flex items-center gap-1.5 text-xs">
                  {passRequirements.length ? (
                    <Check size={12} className="text-emerald-500 font-bold shrink-0" />
                  ) : (
                    <X size={12} className="text-slate-400 dark:text-slate-600 shrink-0" />
                  )}
                  <span className={passRequirements.length ? 'text-slate-700 dark:text-slate-350 font-semibold' : 'text-slate-450 dark:text-slate-500'}>
                    Min 6 chars
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  {passRequirements.uppercase ? (
                    <Check size={12} className="text-emerald-500 font-bold shrink-0" />
                  ) : (
                    <X size={12} className="text-slate-400 dark:text-slate-600 shrink-0" />
                  )}
                  <span className={passRequirements.uppercase ? 'text-slate-700 dark:text-slate-350 font-semibold' : 'text-slate-450 dark:text-slate-500'}>
                    1 Uppercase letter
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  {passRequirements.number ? (
                    <Check size={12} className="text-emerald-500 font-bold shrink-0" />
                  ) : (
                    <X size={12} className="text-slate-400 dark:text-slate-600 shrink-0" />
                  )}
                  <span className={passRequirements.number ? 'text-slate-700 dark:text-slate-350 font-semibold' : 'text-slate-450 dark:text-slate-500'}>
                    1 Numeric digit
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  {passRequirements.special ? (
                    <Check size={12} className="text-emerald-500 font-bold shrink-0" />
                  ) : (
                    <X size={12} className="text-slate-400 dark:text-slate-600 shrink-0" />
                  )}
                  <span className={passRequirements.special ? 'text-slate-700 dark:text-slate-350 font-semibold' : 'text-slate-450 dark:text-slate-500'}>
                    1 Special symbol
                  </span>
                </div>
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            icon={UserPlus}
            className="w-full mt-2"
          >
            Create Account
          </Button>
        </form>

        {/* Redirection footer */}
        <div className="mt-8 text-center border-t border-slate-100 dark:border-slate-900 pt-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors inline-flex items-center gap-0.5"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
