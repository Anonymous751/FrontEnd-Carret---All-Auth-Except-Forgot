// src/utils/otp.js

/**
 * Generate a numeric OTP of given length
 * @param {number} length
 * @returns {string} OTP
 */
export const generateOTP = (length = 6) => {
  let otp = '';
  for (let i = 0; i < length; i++) {
    otp += Math.floor(Math.random() * 10).toString(); // append random digit
  }
  return otp;
};

/**
 * Generate OTP expiry date
 * @param {number} minutes
 * @returns {Date}
 */
export const generateOTPExpiry = (minutes = 200) => {
  return new Date(Date.now() + minutes * 60 * 1000).toString();
};


export const generateResetToken = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// expiry time (e.g., 15 minutes)
export const generateResetTokenExpiry = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 15).toString();
  return now;
};