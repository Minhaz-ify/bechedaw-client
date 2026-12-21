import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { MongoClient, ObjectId } from "mongodb";

const globalForMongo = globalThis;
const mongo = (globalForMongo._bechedawMongo ??= new MongoClient(process.env.MONGODB_URI));
const db = mongo.db(process.env.DB_NAME || "bechedaw");
const baseURL = process.env.BETTER_AUTH_URL;

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db),
  trustedOrigins: [baseURL, "http://localhost:3000"].filter(Boolean),
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },
  socialProviders: process.env.GOOGLE_CLIENT_ID
    ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } }
    : {},
  user: {
    modelName: "users",
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "user", input: true },
      sellerStatus: { type: "string", required: false, input: false },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      businessName: { type: "string", required: false, input: true },
      businessDescription: { type: "string", required: false, input: true },
      isBanned: { type: "boolean", required: false, defaultValue: false, input: false },
      wishlist: { type: "string[]", required: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // Only "user" or "seller" can ever be chosen at sign-up; admin is never self-assignable.
        before: async (user) => {
          const wantsSeller = user.role === "seller";
          return {
            data: {
              ...user,
              role: wantsSeller ? "seller" : "user",
              sellerStatus: wantsSeller ? "pending" : null,
              isBanned: false,
              wishlist: [],
            },
          };
        },
      },
    },
    session: {
      create: {
        before: async (session) => {
          const u = await db.collection("users").findOne({ _id: new ObjectId(String(session.userId)) });
          if (u?.isBanned) throw new APIError("FORBIDDEN", { message: "Your account has been banned" });
        },
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        const pw = String(ctx.body?.password || "");
        if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw))
          throw new APIError("BAD_REQUEST", { message: "Password must contain at least one uppercase and one lowercase letter" });
      }
    }),
  },
  plugins: [
    jwt({
      jwt: {
        issuer: baseURL ? new URL(baseURL).origin : undefined,
        expirationTime: "15m",
        definePayload: ({ user }) => ({ id: user.id, email: user.email }),
      },
    }),
    nextCookies(),
  ],
});
