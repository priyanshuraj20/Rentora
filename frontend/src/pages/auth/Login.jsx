import { useState, useEffect } from "react";
import { Mail, Eye, EyeOff, LockKeyhole } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/authHook";
import ForgotPasswordModal from "../../modals/ForgotPasswordModal";

const Login = ({ switchMode, onClose, role = "owner", setRole }) => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [coldStartNotice, setColdStartNotice] = useState(false);

  useEffect(() => {
    let timer;
    if (loading) {
      timer = setTimeout(() => {
        setColdStartNotice(true);
      }, 3000);
    } else {
      setColdStartNotice(false);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  const { login } = useAuth();
  const navigate = useNavigate();

  const [showForgotModal, setShowForgotModal] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    if (!user.email || !user.password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      const result = await login(user.email, user.password);

      if (!result.success) {
        throw new Error(result.message || "Invalid Email or Password");
      }

      toast.success("Welcome back! 🚀");
      navigate("/role-redirect");
      onClose?.();

    } catch (error) {
      console.error(error.message);
      toast.error(error.message === "Failed to fetch" ? "Server is unreachable" : error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>

      {/* Header */}
      <div className="p-6 pb-4 text-center border-b border-divider">
        {setRole && (
          <div className="flex justify-center mb-3">
            <div className="inline-flex p-1 rounded-xl bg-app border border-divider shadow-inner">
              <button
                type="button"
                onClick={() => setRole("owner")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  role === "owner"
                    ? "bg-primary text-text-primary shadow-sm"
                    : "text-text-muted hover:text-text-secondary hover:bg-white/5"
                }`}
              >
                <span>Owner Portal</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("renter")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  role === "renter"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-text-muted hover:text-text-secondary hover:bg-white/5"
                }`}
              >
                <span>Renter Portal</span>
              </button>
            </div>
          </div>
        )}

        <h1 className="text-text-primary text-xl font-bold tracking-tight">
          {role === "owner" ? "Welcome Back, Owner" : "Welcome Back, Renter"}
        </h1>
        <p className="text-text-secondary text-xs mt-1">
          {role === "owner"
            ? "Sign in to manage gear listings, active rentals & earnings"
            : "Sign in to explore gear nearby, track bookings & voice orders"}
        </p>
      </div>

      {/* Form */}
      <div className="p-8">
        <form className="space-y-4" onSubmit={handleLogin}>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
              Email address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted size-4" />
              <input
                type="email"
                placeholder="name@example.com"
                value={user.email}
                onChange={(e) => {
                  setUser({ ...user, email: e.target.value });
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-card border border-divider rounded-lg text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className={`${role === "renter" ? "text-emerald-400" : "text-primary"} text-xs font-medium hover:underline cursor-pointer`}
              >
                Forgot?
              </button>
            </div>

            <div className="relative">
              <LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted size-4" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={user.password}
                onChange={(e) => {
                  setUser({ ...user, password: e.target.value });
                }}
                className="w-full pl-10 pr-10 py-2.5 bg-card border border-divider rounded-lg text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary text-sm cursor-pointer"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className={`w-full mt-4 font-semibold py-2.5 rounded-lg transition-all shadow-sm active:scale-[0.98] flex items-center justify-center gap-2 text-sm cursor-pointer ${
              role === "renter"
                ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20"
                : "bg-primary hover:bg-primary-hover text-text-primary shadow-primary/20"
            }`}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Logging in...</span>
              </div>
            ) : (
              <>
                <span>Sign In to {role === "owner" ? "Owner Portal" : "Renter Portal"}</span>
                <span className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
              </>
            )}
          </button>

          <div className="relative my-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-divider"></div>
            </div>
            <div className="relative flex justify-center text-[11px] uppercase">
              <span className="bg-surface px-2 text-text-muted font-medium">Or</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const baseUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000/api/v1";
              window.location.href = `${baseUrl}/auth/google?role=${role}`;
            }}
            className="w-full bg-card hover:bg-white/5 border border-divider text-text-primary font-semibold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2.5 text-sm cursor-pointer active:scale-[0.98]"
          >
            <svg className="size-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.26 2.69 1.29 6.61l3.66 2.84C5.81 6.86 8.65 5 12 5z" />
              <path fill="#4285F4" d="M23.74 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68l3.7 2.87c2.16-1.99 3.84-4.92 3.84-8.79z" />
              <path fill="#FBBC05" d="M4.95 14.55A7.01 7.01 0 0 1 4.58 12c0-.88.15-1.74.37-2.55L1.29 6.61A11.96 11.96 0 0 0 0 12c0 1.93.46 3.75 1.29 5.39l3.66-2.84z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.7-2.87c-1.08.72-2.45 1.16-4.23 1.16-3.35 0-6.19-1.86-7.05-4.45l-3.66 2.84C3.26 21.31 7.31 24 12 24z" />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Cloud cold-start helper hint */}
          {coldStartNotice && (
            <div className="mt-2.5 p-2 bg-primary/10 border border-primary/20 rounded-lg text-center animate-fade-in">
              <p className="text-[11px] text-primary font-medium leading-tight">
                ⚡ Free-tier server is waking up from idle state... Thanks for your patience!
              </p>
            </div>
          )}

        </form>
      </div>

      {/* Footer */}
      <div className="bg-card/60 px-8 py-3.5 border-t border-divider text-center">
        <p className="text-text-secondary text-xs">
          Don’t have an account?
          <button className={`${role === "renter" ? "text-emerald-400" : "text-primary"} font-semibold hover:underline ml-1 cursor-pointer`} onClick={() => switchMode("register")}>
            Register
          </button>
        </p>
      </div>

      {showForgotModal && (
        <ForgotPasswordModal onClose={() => setShowForgotModal(false)} />
      )}
    </AuthLayout>
  );
};

export default Login;
