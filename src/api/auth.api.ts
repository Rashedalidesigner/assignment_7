import apiClient from "@/lib/apiClient";

export const userLogin = (payload: { email: string; password: string }) => {
  return apiClient("/auth/login", { method: "POST", body: payload });
};

export const getMyComplaints = () =>
  apiClient("/complaint/my-complaints", {
    method: "GET",
    credentials: "include",
  });

export const userRegister = (payload: {
  name: string;
  email: string;
  password: string;
  phone: string;
}) => {
  return apiClient("/auth/register", { method: "POST", body: payload });
};

export const logoutUser = async () => {
  return apiClient("/auth/logout", {
    method: "POST",
  });
};

export const getCurrentUser = async () => {
  return apiClient("/auth/me");
};

export const getAllUsers = () => {
  return apiClient("/user", {
    method: "GET",
  });
};

export const deleteUser = (id: string) => {
  return apiClient(`/user/${id}`, {
    method: "DELETE",
  });
};

export const GoogleOAuth = (payload: { idToken: string }) => {
  return apiClient("/auth/google", {
    method: "POST",
    body: payload,
    credentials: "include",
  });
};

export const RegisterUser = (payload: {
  name: string;
  email: string;
  password: string;
  phone: string;
}) => {
  return apiClient("/auth/register", {
    method: "POST",
    body: payload,
  });
};

export const verifyEmail = (payload: { email: string; otp: string }) => {
  return apiClient("/auth/verify-email", {
    method: "POST",
    body: payload,
  });
};

export const forgotPassword = (payload: { email: string }) => {
  return apiClient("/auth/forgot-password", {
    method: "POST",
    body: payload,
  });
};

export const resetPassword = (payload: {
  email: string;
  otp: string;
  newPassword: string;
}) => {
  return apiClient("/auth/reset-password", {
    method: "POST",
    body: payload,
  });
};

export const updateUserProfile = (payload: { name: string; phone: string }) => {
  return apiClient("/user/profile", {
    method: "PATCH",
    body: payload,
    credentials: "include",
  });
};

export const changeUserPassword = (payload: {
  currentPassword: string;
  newPassword: string;
}) => {
  return apiClient("/user/change-password", {
    method: "PATCH",
    body: payload,
    credentials: "include",
  });
};

export const uploadProfileImage = (file: File) => {
  const formData = new FormData();
  formData.append("profileImage", file);

  return apiClient("/user/profile-image", {
    method: "PATCH",
    body: formData,
    credentials: "include",
  });
};

export interface StaffApplicationPayload {
  name: string;
  email: string;
  departmentId: string;
  departmentRole: string;
  address: string;
  resume: File;
}

export const staffApplication = (payload: StaffApplicationPayload) => {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("email", payload.email);
  formData.append("departmentId", payload.departmentId);
  formData.append("departmentRole", payload.departmentRole);
  formData.append("address", payload.address);
  formData.append("resume", payload.resume);

  return apiClient("/staff/apply", {
    method: "POST",
    body: formData,
  });
};
export const technicianApplication = (payload: {
  name: string;
  email: string;
  phone: string;
  experienceYears: number;
  specialization: [];
}) => {
  return apiClient("/technician/applay-technician", {
    method: "POST",
    body: payload,
  });
};

export const getStaff = () => {
  return apiClient("/staff", {
    method: "GET",
  });
};

export const getTechnicians = () => {
  return apiClient("/technician", {
    method: "GET",
  });
};

const status: object = {
  status: "APROVED",
};

export const approveStaff = (id: string) => {
  return apiClient(`/staff/aproved/${id}`, {
    method: "PATCH",
    body: JSON.stringify(status),
  });
};

export const approveTechnician = (id: string) => {
  return apiClient(`/technician/approvied-technician/${id}`, {
    method: "PATCH",
    body: JSON.stringify(status),
  });
};

export const deleteStaff = (id: string) => {
  return apiClient(`/staff/${id}`, {
    method: "DELETE",
  });
};
export const deleteTechnician = (id: string) => {
  return apiClient(`/technician/${id}`, {
    method: "DELETE",
  });
};

export const getDepartments = () => {
  return apiClient("/department", {
    method: "GET",
  });
};
export const createDepartment = (payload: {
  name: string;
  description: string;
  code: string;
  email: string;
  phone: string;
}) => {
  return apiClient("/department", {
    method: "POST",
    body: payload,
  });
};

export const updateDepartment = (
  payload: {
    name: string;
    description: string;
    code: string;
    email: string;
    phone: string;
  },
  id: string,
) => {
  return apiClient(`/department/${id}`, {
    method: "PATCH",
    body: payload,
  });
};

export const deleteDepartment = (id: string) => {
  return apiClient(`/department/${id}`, {
    method: "DELETE",
  });
};

export const getLocations = () => {
  return apiClient("/location", {
    method: "GET",
  });
};

export const createLocation = (payload: {
  name: string;
  addressLine: string;
  area: string;
  ward: string;
  city: string;
  postalCode: number;
  latitude: number;
  longitude: number;
  landmark: string;
}) => {
  return apiClient("/location", {
    method: "POST",
    body: payload,
  });
};

export const updateLocation = (
  payload: {
    name: string;
    addressLine: string;
    area: string;
    ward: string;
    city: string;
    postalCode: number;
    latitude: number;
    longitude: number;
    landmark: string;
  },
  id: string,
) => {
  return apiClient(`/location/${id}`, {
    method: "PUT",
    body: payload,
  });
};

export const deleteLocation = (id: string) => {
  return apiClient(`/location/${id}`, {
    method: "DELETE",
  });
};

export const createCategory = (payload: {
  name: string;
  description: string;
  departmentId: string;
}) => {
  return apiClient("/category", {
    method: "POST",
    body: payload,
  });
};

export const updateCategory = (
  payload: { name: string; description: string },
  id: string,
) => {
  return apiClient(`/category/${id}`, {
    method: "PUT",
    body: payload,
  });
};

export const deleteCategory = (id: string) => {
  return apiClient(`/category/${id}`, {
    method: "DELETE",
  });
};

export const getCategories = () => {
  return apiClient("/category", {
    method: "GET",
  });
};

export const createComplaint = (payload: {
  title: string;
  description: string;
  zoneId: string;
  priority: string;
  latitude: number;
  longitude: number;
  file: File;
}) => {
  const formData = new FormData();

  formData.append("title", payload.title);
  formData.append("description", payload.description);
  formData.append("zoneId", payload.zoneId);
  formData.append("priority", payload.priority);
  formData.append("latitude", String(payload.latitude));
  formData.append("longitude", String(payload.longitude));

  // Backend expects "image"
  formData.append("image", payload.file, payload.file.name);

  return apiClient("/complaint", {
    method: "POST",
    body: formData,
  });
};

export const updateComplaint = (
  payload: {
    title: string;
    description: string;
    status: string;
    priority: string;
  },
  id: string,
) => {
  return apiClient(`/complaint/${id}`, {
    method: "PATCH",
    body: payload,
  });
};

export const deleteComplaint = (id: string) => {
  return apiClient(`/complaint/${id}`, {
    method: "DELETE",
  });
};

export const getComplaints = () => {
  return apiClient("/complaint", {
    method: "GET",
  });
};

export const feedBack = (payload: {
  complaintId: string;
  authorId: string;
  rating: number;
  comment: string;
}) => {
  return apiClient("/feedback", {
    method: "POST",
    body: payload,
  });
};

export const getFeedbacks = () => {
  return apiClient("/feedback", {
    method: "GET",
  });
};

export const deleteFeedback = (id: string) => {
  return apiClient(`/feedback/${id}`, {
    method: "DELETE",
  });
};

export const createAssignment = (payload: {
  technicianId: string;
  compaintId: string;
  workStatus: string;
}) => {
  return apiClient("/assignment", {
    method: "POST",
    body: payload,
  });
};

export const updateAssignment = (
  payload: { technicianId: string; workStatus: string },
  id: string,
) => {
  return apiClient(`/assignment/${id}`, {
    method: "PATCH",
    body: payload,
  });
};

export const deleteAssignment = (id: string) => {
  return apiClient(`/assignment/${id}`, {
    method: "DELETE",
  });
};

export const getAssignments = () => {
  return apiClient("/assignment", {
    method: "GET",
  });
};

export const createAttachment = (payload: {
  complaintId: string;
  file: File;
}) => {
  const formData = new FormData();

  formData.append("complaintId", payload.complaintId);
  formData.append("file", payload.file);

  return apiClient("/addAttchment", {
    method: "POST",
    body: formData,
  });
};

export const getAttachments = () => {
  return apiClient("/addAttchment", {
    method: "GET",
  });
};
