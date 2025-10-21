import axios from "axios";
import ApiClient from "../api-client/ApiClient";

const baseUrl = import.meta.env.VITE_API_BASE_URL;

// Auth Endpoints
const registerUrl = `${baseUrl}/v1/auth/register`;
const loginUrl = `${baseUrl}/v1/auth/login`;
const forgotUrl = `${baseUrl}/v1/auth/forgot`;
const verifyUrl = `${baseUrl}/v1/auth/verify`;
const resetPassUrl = `${baseUrl}/v1/auth/reset`;

// Mutations
export const SignUpMutation = async (userData) => {
  try {
    const res = await axios.post(registerUrl, userData);
    return res.data;
  } catch (error) {
    throw error?.response?.data || "Signup Failed";
  }
};

export const loginMutation = async (userData) => {
  try {
    const res = await axios.post(loginUrl, userData);
    return res.data;
  } catch (error) {
    throw error?.response?.data || "Login Failed";
  }
};

export const ForgotMutation = async (userData) => {
  try {
    const res = await axios.post(forgotUrl, userData);
    return res.data;
  } catch (error) {
    throw error?.response?.data || "Something went wrong";
  }
};

export const VerifyOtpMutation = async ({ id, otp }) => {
  try {
    const res = await axios.post(`${verifyUrl}/${id}`, { otp });
    return res.data;
  } catch (error) {
    throw error?.response?.data || "OTP verification failed";
  }
};

export const ResendOtp = async (id) => {
  try {
    const resendOtpUrl = `${baseUrl}/v1/auth/resendOTP/${id}?type=reset`;
    const res = await axios.get(resendOtpUrl);
    return res.data;
  } catch (error) {
    throw error?.response?.data || "Failed to resend OTP";
  }
};

export const ResetPasswordMutation = async ({ id, password, token }) => {
  try {
    const res = await axios.post(
      `${resetPassUrl}/${id}`,
      { password },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (error) {
    throw error?.response?.data || "Failed to reset password";
  }
};
