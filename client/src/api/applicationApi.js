import axiosInstance from "./axiosInstance";
export const applyForJob = (jobId, data) =>
  axiosInstance.post(`/applications/${jobId}`, data);
export const getMyApplications = (params = {}) =>
  axiosInstance.get("/applications/my", { params });
export const getApplicationById = (id) =>
  axiosInstance.get(`/applications/${id}`);
export const withdrawApplication = (id) =>
  axiosInstance.patch(`/applications/${id}/withdraw`);
export const updateApplicationStatus = (id, status) =>
  axiosInstance.patch(`/applications/${id}/status`, { status });
