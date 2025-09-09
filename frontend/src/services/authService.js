import api from "./api";

export const login = async (username, password) => {
  try {
    const { data } = await api.post("login.php", { username, password });

  
    return data;
    
  } catch ({ response }) {
    return { error: response?.data?.error || "Không thể kết nối server" };
  }
};

export const getUsers = async () => {
  try {
    const { data } = await api.get("login.php");
    return data;
  } catch {
    return { error: "Không thể tải danh sách người dùng" };
  }
};
