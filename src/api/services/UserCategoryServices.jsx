import ApiClient from "../api-client/ApiClient";

export const UserCategoryServices = async () => {
  try {
    const res = await ApiClient.get("/v1/catagory");
    return res.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch user categories"
    );
  }
};
