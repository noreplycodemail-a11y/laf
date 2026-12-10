import api from "../services/api";

// Get All Registrations (with pagination, search & filters)
export const getAllRegistrations = (params = {}) => {
  return api.get("/registrations", { params });
};

// Get All Registration Payments (with pagination, search & filters)
export const getAllRegistrationPayments = (params = {}) => {
  return api.get("/registrations/payments", { params });
};

// Get Single Registration By ID
export const getRegistrationById = (id) => {
  return api.get(`/registrations/${id}`);
};

// Action APIs commented out (Razorpay auto-confirms registrations; kept for future use)
// // Verify Payment
// export const verifyRegistrationPayment = (id) => {
//   return api.patch(`/registrations/${id}/verify-payment`);
// };
//
// // Reject Payment
// export const rejectRegistrationPayment = (id, data = {}) => {
//   return api.patch(`/registrations/${id}/reject-payment`, data);
// };
//
// // Approve Application
// export const approveRegistrationApplication = (id) => {
//   return api.patch(`/registrations/${id}/approve`);
// };
//
// // Reject Application
// export const rejectRegistrationApplication = (id, data = {}) => {
//   return api.patch(`/registrations/${id}/reject`, data);
// };
