import { Router } from "express";
import {
  login,
  logout,
  me,
  register,
  sendOTP,
  verifyOTP,
  refreshToken,
  forgotPassword,
  resetPassword,
  demoLogin,
  googleAuthCallback,
} from "../controllers/auth.controller";
import passport from "../config/passport";
import { env } from "../config/env";
import { VerifyUser } from "../middlewares/verifyUser";
import { OTP_LIMITER, AUTH_LIMITER } from "../middlewares/rateLimiter";

const router = Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post("/register", AUTH_LIMITER, register);

/**
 * @swagger
 * /auth/send-otp:
 *   post:
 *     summary: Request for the otp
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP sent successfully
 */
router.post("/send-otp", OTP_LIMITER, sendOTP);

/**
 * @swagger
 * /auth/verify-otp:
 *   post:
 *     summary: Verify the otp
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               otp:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP verified successfully
 */
router.post("/verify-otp", verifyOTP);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User logged in successfully
 */
router.post("/login", AUTH_LIMITER, login);

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get current user
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: User fetched successfully
 */
router.get("/me", VerifyUser, me);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout a user
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: User logged out successfully
 */
router.post("/logout", VerifyUser, logout);

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Refresh Access Token
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Access token refreshed successfully
 *       401:
 *         description: Refresh token missing or expired
 */
router.post("/refresh", refreshToken);

router.post("/forgot-password", OTP_LIMITER, forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/demo-login", demoLogin);

router.get("/google", (req, res, next) => {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET || !env.GOOGLE_CALLBACK_URL) {
    return res.status(503).json({
      success: false,
      message: "Google OAuth is not configured on this server",
    });
  }
  const roleState = req.query.role === "owner" ? "owner" : "renter";
  return passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
    state: roleState,
  })(req, res, next);
});

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${env.CLIENT_URL}/?authError=google_failed`,
  }),
  googleAuthCallback,
);

export default router;
