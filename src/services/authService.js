export const loginUser = async (data) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email === "admin@test.com" && data.password === "123456") {
        resolve({ token: "fake-jwt-token" });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1000);
  });
};

export const registerUser = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: "User registered successfully" });
    }, 1000);
  });
};
