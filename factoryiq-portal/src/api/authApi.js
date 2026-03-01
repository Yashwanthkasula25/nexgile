import { loginSuccess } from "../store/authSlice";

const roleCredentials = {
  admin: { username: "admin", password: "admin@123" },
  customer: { username: "customer", password: "customer@123" },
};

export const authApi = {
  async login(dispatch, users, username, password) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const match = Object.entries(roleCredentials).find(
      ([, creds]) => username === creds.username && password === creds.password
    );
    if (!match) {
      throw new Error("Invalid username or password.");
    }

    const [role] = match;
    const user = users[role];
    const token = `token-${role}-${Date.now()}`;
    dispatch(loginSuccess({ user, token }));
    return user;
  },
};
