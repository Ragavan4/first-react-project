const API_BASE_URL = "http://localhost:5007/api";

export async function registerUser(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/Registration/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return data;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
}

export async function loginUser(email, password) {
  try {
    const query = new URLSearchParams({ email, password }).toString();

    const response = await fetch(
      `${API_BASE_URL}/Registration/login?${query}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

export async function getAllUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/Registration/getAllUsers`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}

export async function deleteUser(id) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/Registration/deleteUser/${id}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete user");
    }

    return data;
  } catch (error) {
    console.error("Delete user error:", error);
    throw error;
  }
}

export async function submitFeedback(feedbackData) {
  try {
    const response = await fetch(`${API_BASE_URL}/Feedback/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(feedbackData),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Failed to submit feedback");
    }

    return data;
  } catch (error) {
    console.error("Submit feedback error:", error);
    throw error;
  }
}

export async function getAllFeedbacks() {
  try {
    const response = await fetch(`${API_BASE_URL}/Feedback/all`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch feedbacks");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch feedback error:", error);
    throw error;
  }
}

export const updateUser = async (user) => {
  const response = await fetch(
    `${API_BASE_URL}/Registration/updateUser/${user.id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  return await response.json();
};
