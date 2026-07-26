import { createServerFn } from "@tanstack/react-start";
import { store } from "@/lib/store";

export const getHealthServerFn = createServerFn().handler(async () => {
  return {
    status: "online",
    service: "DKN Full-Stack Engine",
    environment: "production",
    timestamp: new Date().toISOString(),
    version: "2.5.0"
  };
});

export const getProductsServerFn = createServerFn().handler(async () => {
  return store.getProducts();
});

export const getOrdersServerFn = createServerFn().handler(async () => {
  return store.getOrders();
});

export const authenticateUserServerFn = createServerFn()
  .validator((data: { email: string; password?: string; name?: string }) => data)
  .handler(async ({ data }) => {
    const isAdmin = data.email?.toLowerCase().includes("admin") || data.password === "admin123";
    const role: "customer" | "admin" = isAdmin ? "admin" : "customer";
    const userProfile = {
      id: "u-" + Date.now(),
      name: data.name || (isAdmin ? "DKN Admin" : "Ananya Roy"),
      email: data.email || (isAdmin ? "admin@dkn.com" : "customer@dkn.com"),
      role,
      isLoggedIn: true,
      token: "dkn_server_jwt_" + Math.floor(Math.random() * 1000000)
    };

    store.loginUser(userProfile.email, userProfile.name);
    return { success: true, user: userProfile };
  });
