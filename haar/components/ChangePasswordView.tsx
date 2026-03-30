import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface PasswordStrength {
  score: number; // 0-4
  label: 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  color: string;
}

const ChangePasswordView: React.FC = () => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  // Password strength checker
  const calculatePasswordStrength = (password: string): PasswordStrength => {
    let score = 0;

    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    // Character variety checks
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++; // Upper and lowercase
    if (/\d/.test(password)) score++; // Numbers
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++; // Special characters

    // Determine label and color
    if (score <= 1) {
      return { score, label: 'Weak', color: 'text-red-600' };
    } else if (score === 2) {
      return { score, label: 'Medium', color: 'text-yellow-600' };
    } else if (score === 3) {
      return { score, label: 'Strong', color: 'text-green-600' };
    } else {
      return { score, label: 'Very Strong', color: 'text-green-700' };
    }
  };

  // Update strength indicator when new password changes
  useEffect(() => {
    if (formData.newPassword) {
      setPasswordStrength(calculatePasswordStrength(formData.newPassword));
    } else {
      setPasswordStrength(null);
    }
  }, [formData.newPassword]);

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    // Current password check (in real app, would validate against server)
    if (!formData.currentPassword) {
      newErrors.push('Current password is required');
    }

    // New password checks
    if (!formData.newPassword) {
      newErrors.push('New password is required');
    } else {
      if (formData.newPassword.length < 8) {
        newErrors.push('Password must be at least 8 characters long');
      }
      if (!/[a-z]/.test(formData.newPassword) || !/[A-Z]/.test(formData.newPassword)) {
        newErrors.push('Password must contain both uppercase and lowercase letters');
      }
      if (!/\d/.test(formData.newPassword)) {
        newErrors.push('Password must contain at least one number');
      }
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword)) {
        newErrors.push('Password must contain at least one special character');
      }
    }

    // Confirm password check
    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.push('Passwords do not match');
    }

    // Same as current password check
    if (formData.currentPassword && formData.newPassword === formData.currentPassword) {
      newErrors.push('New password must be different from current password');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);

    if (validateForm()) {
      // In real app, would send to server
      console.log('Password update requested');

      // Show success message
      setSuccess(true);

      // Reset form
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });

      // Hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  const getStrengthBarWidth = () => {
    if (!passwordStrength) return '0%';
    return `${(passwordStrength.score / 5) * 100}%`;
  };

  const getStrengthBarColor = () => {
    if (!passwordStrength) return 'bg-gray-300';
    if (passwordStrength.score <= 1) return 'bg-red-600';
    if (passwordStrength.score === 2) return 'bg-yellow-600';
    if (passwordStrength.score === 3) return 'bg-green-600';
    return 'bg-green-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl"
    >
      <h3 className="text-[11px] font-medium tracking-wide uppercase mb-8">Change Password</h3>

      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-green-50 border border-green-200"
        >
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <div>
              <h4 className="text-[10px] font-bold tracking-wide uppercase text-green-800 mb-1">
                Password Updated
              </h4>
              <p className="text-[10px] text-green-700">
                Your password has been successfully changed.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Error Messages */}
      {errors.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-50 border border-red-200"
        >
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="flex-grow">
              <h4 className="text-[10px] font-bold tracking-wide uppercase text-red-800 mb-2">
                Please fix the following errors
              </h4>
              <ul className="text-[10px] text-red-700 space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Current Password */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
            CURRENT PASSWORD*
          </label>
          <div className="relative">
            <input
              type={showPasswords.current ? 'text' : 'password'}
              required
              value={formData.currentPassword}
              onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
              className="w-full border border-black px-4 py-3 pr-20 text-[13px] focus:outline-none bg-white"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({ ...showPasswords, current: !showPasswords.current })
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold tracking-widest uppercase underline decoration-1 hover:opacity-50"
            >
              {showPasswords.current ? 'HIDE' : 'SHOW'}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
            NEW PASSWORD*
          </label>
          <div className="relative">
            <input
              type={showPasswords.new ? 'text' : 'password'}
              required
              value={formData.newPassword}
              onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              className="w-full border border-black px-4 py-3 pr-20 text-[13px] focus:outline-none bg-white"
            />
            <button
              type="button"
              onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold tracking-widest uppercase underline decoration-1 hover:opacity-50"
            >
              {showPasswords.new ? 'HIDE' : 'SHOW'}
            </button>
          </div>

          {/* Password Strength Indicator */}
          {formData.newPassword && (
            <div className="mt-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[9px] tracking-wide uppercase opacity-60">
                  Password Strength
                </span>
                {passwordStrength && (
                  <span
                    className={`text-[9px] font-bold tracking-wider uppercase ${passwordStrength.color}`}
                  >
                    {passwordStrength.label}
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 bg-gray-200">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: getStrengthBarWidth() }}
                  transition={{ duration: 0.3 }}
                  className={`h-full ${getStrengthBarColor()}`}
                />
              </div>
            </div>
          )}

          {/* Password Requirements */}
          <div className="mt-3 p-4 bg-gray-50 border border-gray-200">
            <h4 className="text-[9px] font-bold tracking-wide uppercase mb-3 opacity-70">
              Password Requirements
            </h4>
            <ul className="text-[10px] space-y-1.5">
              <li
                className={`flex items-center gap-2 ${
                  formData.newPassword.length >= 8 ? 'text-green-600' : 'opacity-60'
                }`}
              >
                <span className="text-[8px]">
                  {formData.newPassword.length >= 8 ? '✓' : '○'}
                </span>
                At least 8 characters
              </li>
              <li
                className={`flex items-center gap-2 ${
                  /[a-z]/.test(formData.newPassword) && /[A-Z]/.test(formData.newPassword)
                    ? 'text-green-600'
                    : 'opacity-60'
                }`}
              >
                <span className="text-[8px]">
                  {/[a-z]/.test(formData.newPassword) && /[A-Z]/.test(formData.newPassword)
                    ? '✓'
                    : '○'}
                </span>
                Upper and lowercase letters
              </li>
              <li
                className={`flex items-center gap-2 ${
                  /\d/.test(formData.newPassword) ? 'text-green-600' : 'opacity-60'
                }`}
              >
                <span className="text-[8px]">{/\d/.test(formData.newPassword) ? '✓' : '○'}</span>
                At least one number
              </li>
              <li
                className={`flex items-center gap-2 ${
                  /[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword)
                    ? 'text-green-600'
                    : 'opacity-60'
                }`}
              >
                <span className="text-[8px]">
                  {/[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword) ? '✓' : '○'}
                </span>
                At least one special character (!@#$%^&*)
              </li>
            </ul>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
            CONFIRM NEW PASSWORD*
          </label>
          <div className="relative">
            <input
              type={showPasswords.confirm ? 'text' : 'password'}
              required
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full border border-black px-4 py-3 pr-20 text-[13px] focus:outline-none bg-white"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold tracking-widest uppercase underline decoration-1 hover:opacity-50"
            >
              {showPasswords.confirm ? 'HIDE' : 'SHOW'}
            </button>
          </div>
          {formData.confirmPassword && formData.newPassword !== formData.confirmPassword && (
            <p className="text-[9px] text-red-600 mt-1">Passwords do not match</p>
          )}
          {formData.confirmPassword && formData.newPassword === formData.confirmPassword && (
            <p className="text-[9px] text-green-600 mt-1">✓ Passwords match</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-black text-white py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all duration-300"
          >
            Update Password
          </button>
        </div>
      </form>

      {/* Security Tips */}
      <div className="mt-8 p-6 bg-gray-50 border border-gray-200">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 mt-0.5 flex-shrink-0 opacity-60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <h4 className="text-[10px] font-bold tracking-wide uppercase mb-2">Security Tips</h4>
            <ul className="text-[10px] leading-relaxed opacity-70 space-y-1">
              <li>• Use a unique password that you don't use for other accounts</li>
              <li>• Avoid using personal information in your password</li>
              <li>• Consider using a password manager for better security</li>
              <li>• Change your password regularly (every 3-6 months)</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChangePasswordView;
