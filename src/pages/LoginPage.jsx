import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import NovaLogo from '../components/NovaLogo';
import SocialButton from '../components/SocialButton';
import GlowingAvatar from '../components/GlowingAvatar';
import { auth } from "../firebaseConfig";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { Bounce, ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const LoginPage = () => {

  let EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let lowercase = /(?=.*[a-z])/;
  let uppercase = /(?=.*[A-Z])/;
  let digit = /(?=.*\d)/;
  let special = /(?=.*[@$!%*?&])/;
  let characters = /^.{8,16}$/;

  // States matching your previous code
  const [email, setEmail] = useState("");
  const [emailError, SetEmailError] = useState("");
  
  const [password, setPassword] = useState("");
  let [PasswordError, SetPasswordError] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  
  const [resetEmail, setResetEmail] = useState("");
  const [resetEmailError, setResetEmailError] = useState("");
  
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Handlers
  const handleEmail = (e) => {
    setEmail(e.target.value);
    SetEmailError("");
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
    SetPasswordError("");
  };

  // 🔹 Your exact handleLogin Logic
  const handleLogin = () => {
    if (!email) {
      SetEmailError("Please Enter Your Email :");
    } else if (!EmailRegex.test(email)) {
      SetEmailError("Please Enter Valid Email :");
    }

    if (!password) {
      SetPasswordError("Please Enter Your Password :");
    } else if (!characters.test(password)) {
      SetPasswordError("Password must be 8-16 characters long :");
    } else if (!lowercase.test(password)) {
      SetPasswordError("Must contain at least one lowercase letter :");
    } else if (!uppercase.test(password)) {
      SetPasswordError("Must contain at least one uppercase letter :");
    } else if (!digit.test(password)) {
      SetPasswordError("Must contain at least one digit :");
    } else if (!special.test(password)) {
      SetPasswordError("Must contain at least one special character :");
    }

    if (
      email &&
      password &&
      EmailRegex.test(email) &&
      lowercase.test(password) &&
      uppercase.test(password) &&
      digit.test(password) &&
      special.test(password) &&
      characters.test(password)
    ) {
      setLoading(true);

      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          setLoading(false);

          if (userCredential.user.emailVerified) {
            toast.success("Login Successfully", { autoClose: 2000 });
            setTimeout(() => {
              navigate("/dashboard");
            }, 2000);
          } else {
            toast.error("Verify Your Email first!");
          }
        })
        .catch((error) => {
          setLoading(false);
          switch (error.code) {
            case "auth/invalid-credential":
              toast.error("Email or Password is incorrect!");
              break;

            case "auth/user-not-found":
              toast.error("No account found with this email!");
              break;

            case "auth/wrong-password":
              toast.error("Incorrect password!");
              break;

            case "auth/invalid-email":
              toast.error("Invalid email address!");
              break;

            case "auth/too-many-requests":
              toast.error("Too many failed attempts. Try again later.");
              break;

            case "auth/network-request-failed":
              toast.error("Check your internet connection.");
              break;

            default:
              toast.error(error.message);
          }
        });
    }
  };

  const handleResetPassword = async () => {
    if (!resetEmail) {
      setResetEmailError("Please enter your email.");
      return;
    }

    if (!EmailRegex.test(resetEmail)) {
      setResetEmailError("Please enter a valid email.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, resetEmail);

      toast.success("Password reset link sent to your email.");

      setShowForgotModal(false);
      setResetEmail("");
      setResetEmailError("");
    } catch (error) {
      switch (error.code) {
        case "auth/user-not-found":
          toast.error("No account found with this email.");
          break;

        case "auth/invalid-email":
          toast.error("Invalid email address.");
          break;

        case "auth/network-request-failed":
          toast.error("Check your internet connection.");
          break;

        default:
          toast.error(error.message);
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 sm:px-6 bg-[#06030c] overflow-hidden selection:bg-purple-500 selection:text-white">
      
  
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />

      <div className="absolute top-[-15%] right-[-10%] w-[650px] h-[650px] bg-purple-600/25 rounded-full blur-[160px] pointer-events-none animate-float-glow"></div>
      <div className="absolute bottom-[-15%] left-[-10%] w-[550px] h-[550px] bg-pink-600/20 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Main Glassmorphic Container Card */}
      <div className="relative w-full max-w-[465px] nova-glass-card nova-glow-border rounded-[32px] p-6 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.85)] z-10">
        
        {/* Top Header */}
        <div className="flex items-start justify-between mb-4 relative">
          <NovaLogo />
          <div className="-mt-3 -mr-3">
            <GlowingAvatar />
          </div>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-6 -mt-3">
          <h1 className="text-3xl sm:text-[35px] font-bold font-outfit text-white leading-tight tracking-tight mb-2">
            Welcome <span className="text-gradient-purple-pink">back</span>
          </h1>
          <p className="text-purple-200/60 text-sm font-normal leading-relaxed">
            Log in to continue accessing your Nova account.
          </p>
        </div>

        {/* Login Fields Container */}
        <div className="space-y-3.5">
          
          {/* 1. Email Address Field */}
          <div>
            <div className="nova-input-group flex items-center px-4 py-3.5 rounded-2xl text-sm w-full">
              <Mail className="w-5 h-5 text-purple-300/60 mr-3.5 shrink-0" />
              <input
                type="email"
                value={email}
                onChange={handleEmail}
                placeholder="Email Address"
                className="bg-transparent border-none outline-none w-full text-white placeholder:text-purple-200/40 text-[15px]"
              />
            </div>
            {emailError && (
              <p className="mt-2 rounded-xl bg-red-500/90 px-3 py-1.5 text-xs font-medium text-white shadow-md">
                {emailError}
              </p>
            )}
          </div>

          {/* 2. Password Field */}
          <div>
            <div className="nova-input-group flex items-center px-4 py-3.5 rounded-2xl text-sm w-full">
              <Lock className="w-5 h-5 text-purple-300/60 mr-3.5 shrink-0" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={handlePassword}
                placeholder="Password"
                className="bg-transparent border-none outline-none w-full text-white placeholder:text-purple-200/40 text-[15px]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-purple-300/50 hover:text-purple-200 transition-colors p-1"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {PasswordError && (
              <p className="mt-2 rounded-xl bg-red-500/90 px-3 py-1.5 text-xs font-medium text-white shadow-md">
                {PasswordError}
              </p>
            )}
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between pt-1 text-xs text-purple-200/70">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                defaultChecked={true}
                className="nova-checkbox"
              />
              <span>Remember me</span>
            </label>

            {/* Forgot Password Trigger */}
            <span
              onClick={() => {
                setShowForgotModal(true);
                setResetEmail(email);
              }}
              className="cursor-pointer font-semibold text-purple-300 hover:text-pink-300 transition-colors underline underline-offset-4"
            >
              Forgot Password?
            </span>
          </div>

          {/* Log In Button Trigger */}
          <div onClick={!loading ? handleLogin : undefined}>
            <button
              type="button"
              className="w-full mt-5 py-3.5 px-6 rounded-2xl text-white font-semibold text-[15px] text-gradient-btn flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(168,85,247,0.45)] hover:shadow-[0_14px_35px_rgba(236,72,153,0.55)] active:scale-[0.99] transition-all duration-200 cursor-pointer"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <span className="w-5 h-5 border-4 border-white/40 border-t-white rounded-full animate-spin"></span>
                  <span>Logging in...</span>
                </div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5 ml-1 stroke-[2.5]" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-purple-500/20"></div>
          </div>
          <span className="relative px-3.5 bg-[#0a0618] text-xs text-purple-300/50">
            or continue with
          </span>
        </div>

        {/* Social Logins */}
        <div className="flex items-center gap-3">
          <SocialButton provider="Google" onClick={() => navigate('/dashboard')} />
          <SocialButton provider="Apple" onClick={() => navigate('/dashboard')} />
          <SocialButton provider="Facebook" onClick={() => navigate('/dashboard')} />
        </div>

        {/* Footer Link */}
        <div className="mt-7 text-center text-xs text-purple-200/60">
          Don't have an account?{' '}
          <Link to="/signup" className="text-purple-300 font-semibold underline">
            Sign up
          </Link>
        </div>
      </div>

      {/* 🔹 Your Exact Forgot Password Modal with Nova Dark Theme */}
      {showForgotModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 sm:p-6 animate-[fadeIn_0.25s_ease-out]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowForgotModal(false);
              setResetEmailError("");
            }
          }}
        >
          <div className="relative w-full max-w-md rounded-3xl border border-purple-500/30 bg-[#0d091e] p-6 sm:p-8 shadow-2xl shadow-purple-950/50">
            {/* Close (X) button */}
            <button
              type="button"
              onClick={() => {
                setShowForgotModal(false);
                setResetEmailError("");
              }}
              className="absolute right-5 top-5 text-purple-300 hover:text-white p-1 text-lg font-bold"
            >
              ✕
            </button>

            <h2 className="mt-2 text-center text-2xl sm:text-3xl font-bold font-outfit text-white">
              Password Recovery
            </h2>

            <p className="mt-3 text-center text-xs sm:text-sm text-purple-200/70 leading-relaxed">
              No worries! Enter your email and we'll send you instructions to reset your password.
            </p>

            <div className="mt-6">
              <div className="nova-input-group flex items-center px-4 py-3.5 rounded-2xl text-sm w-full">
                <Mail className="w-5 h-5 text-purple-300/60 mr-3.5 shrink-0" />
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => {
                    setResetEmail(e.target.value);
                    setResetEmailError("");
                  }}
                  placeholder="Your email address"
                  className="bg-transparent border-none outline-none w-full text-white placeholder:text-purple-200/40 text-sm"
                />
              </div>

              {resetEmailError && (
                <p className="mt-2 rounded-xl bg-red-500/90 px-3 py-1.5 text-xs font-medium text-white shadow-md">
                  {resetEmailError}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowForgotModal(false);
                  setResetEmailError("");
                }}
                className="flex-1 rounded-xl border border-purple-500/30 bg-purple-950/30 px-5 py-3 text-xs font-semibold text-purple-200 hover:bg-purple-900/40"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleResetPassword}
                className="flex-1 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 px-5 py-3 text-xs font-semibold text-white shadow-lg hover:shadow-purple-500/40"
              >
                Send Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;