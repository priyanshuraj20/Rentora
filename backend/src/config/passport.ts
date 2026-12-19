import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { env } from "./env";
import { User } from "../models/user.model";
import logger from "./logger";

if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_CALLBACK_URL) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
        callbackURL: env.GOOGLE_CALLBACK_URL,
        passReqToCallback: true,
      },
      async (req, _accessToken, _refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value?.toLowerCase()?.trim();
          if (!email) {
            return done(new Error("Google account has no verified email"), undefined);
          }

          let user = await User.findOne({ email });

          if (user?.isBlocked) {
            return done(new Error("Your account has been suspended"), undefined);
          }

          if (!user) {
            const requestedRole = req.query?.state === "owner" ? "owner" : "renter";
            const displayName = profile.displayName?.trim() || "Rentora User";
            const avatar =
              profile.photos?.[0]?.value ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=f97316&color=fff&bold=true`;

            user = await User.create({
              email,
              name: displayName,
              profileImage: avatar,
              roles: requestedRole,
              isVerified: true,
              isActive: true,
              verifications: {
                email: { isVerified: true, verifiedAt: new Date() },
              },
            });

            logger.info("Created new user via Google OAuth", { email, role: requestedRole });
          } else if (!user.isVerified) {
            user.isVerified = true;
            await user.save();
          }

          return done(null, user);
        } catch (err) {
          logger.error("Google OAuth strategy error", { error: err });
          return done(err as Error, undefined);
        }
      },
    ),
  );
} else {
  logger.info("Google OAuth env vars not configured — Google login disabled");
}

export default passport;
