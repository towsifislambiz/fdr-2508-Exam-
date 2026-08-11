import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import NovaLogo from '../components/NovaLogo';
import SocialButton from '../components/SocialButton';
import GlowingAvatar from '../components/GlowingAvatar';
import { auth } from "../firebaseConfig";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { Bounce, ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const SignUpPage = () => {

  let EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let lowercase = /(?=.*[a-z])/;
  let uppercase = /(?=.*[A-Z])/;
  let digit = /(?=.*\d)/;
  let special = /(?=.*[@$!%*?&])/;
  let characters = /^.{8,16}$/;

  let [name, SetName] = useState("");
  let [nameError, SetNameError] = useState("");
  
  let [email, SetEmail] = useState("");
  let [emailError, SetEmailError] = useState("");
  
  let [password, SetPassword] = useState("");
  let [PasswordError, SetPasswordError] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeError, setAgreeError] = useState("");

  const navigate = useNavigate();


  let handleName = (e) => {
    SetName(e.target.value);
    SetNameError("");
  };

  let handleEmail = (e) => {
    SetEmail(e.target.value);
    SetEmailError("");
  };

  let handlePassword = (e) => {
    SetPassword(e.target.value);
    SetPasswordError("");
  };

  const handleCreatAccount = () => {
    if (!name) {
      SetNameError("Please Enter Your Name :");
    }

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

    if (!agreeTerms) {
      setAgreeError("You must agree to the Terms of Service");
    } else {
      setAgreeError("");
    }

    if (
      name &&
      email &&
      password &&
      agreeTerms &&
      EmailRegex.test(email) &&
      lowercase.test(password) &&
      uppercase.test(password) &&
      digit.test(password) &&
      special.test(password) &&
      characters.test(password)
    ) {
      setLoading(true);

      createUserWithEmailAndPassword(auth, email, password)
        .then(async (userCredential) => {
          await updateProfile(userCredential.user, {
            displayName: name,
          });

          await sendEmailVerification(userCredential.user);

          toast.success("Registration Successful! Verification email sent.", {
            autoClose: 2000,
          });
          
          setLoading(false);

          setTimeout(() => {
            navigate("/login");
          }, 2000);
        })
        .catch((error) => {
          setLoading(false);
          const errorCode = error.code;

          if (errorCode.includes("auth/email-already-in-use")) {
            toast.error("This email is already registered. Please use another email.", {
              autoClose: 3000,
            });
          } else {
            toast.error(error.message, {
              autoClose: 3000,
            });
          }
        });
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 sm:px-6 bg-[#06030c] overflow-hidden selection:bg-purple-500 selection:text-white">
      
      {/* Toast Notification Container from your code */}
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

      {/* Background Ambient Neon Radial Glows */}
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
            Create <span className="text-gradient-purple-pink">your</span> account
          </h1>
          <p className="text-purple-200/60 text-sm font-normal leading-relaxed">
            Join Nova and discover a better way to connect.
          </p>
        </div>

        {/* Sign Up Fields Container (NO <form> onSubmit!) */}
        <div className="space-y-3.5">
          
          {/* 1. Full Name Field */}
          <div>
            <div className="nova-input-group flex items-center px-4 py-3.5 rounded-2xl text-sm w-full">
              <User className="w-5 h-5 text-purple-300/60 mr-3.5 shrink-0" />
              <input
                type="text"
                value={name}
                onChange={handleName}
                placeholder="Full Name"
                className="bg-transparent border-none outline-none w-full text-white placeholder:text-purple-200/40 text-[15px]"
              />
            </div>
            {nameError && (
              <p className="mt-2 rounded-xl bg-red-500/90 px-3 py-1.5 text-xs font-medium text-white shadow-md">
                {nameError}
              </p>
            )}
          </div>

          {/* 2. Email Address Field */}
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

          {/* 3. Password Field */}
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

          {/* Terms Checkbox */}
          <div className="pt-2 space-y-1 text-xs text-purple-200/70">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => { setAgreeTerms(e.target.checked); setAgreeError(""); }}
                className="nova-checkbox mt-0.5 shrink-0"
              />
              <span className="leading-snug">
                I agree to the{' '}
                <Link to="/terms" className="text-purple-300 underline">Terms of Service</Link>{' '}
                and <Link to="/privacy" className="text-purple-300 underline">Privacy Policy</Link>
              </span>
            </label>
            {agreeError && (
              <p className="mt-1 text-red-400 text-xs font-medium">{agreeError}</p>
            )}
          </div>

          {/* Button Wrapper with onClick={!loading ? handleCreatAccount : undefined} matching your code */}
          <div onClick={!loading ? handleCreatAccount : undefined}>
            <button
              type="button"
              className="w-full mt-5 py-3.5 px-6 rounded-2xl text-white font-semibold text-[15px] text-gradient-btn flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(168,85,247,0.45)] hover:shadow-[0_14px_35px_rgba(236,72,153,0.55)] active:scale-[0.99] transition-all duration-200 cursor-pointer"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <span className="w-5 h-5 border-4 border-white/40 border-t-white rounded-full animate-spin"></span>
                  <span>Creating...</span>
                </div>
              ) : (
                <>
                  <span>Create Account</span>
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
            or sign up with
          </span>
        </div>

        {/* Social Logins */}
        <div className="flex items-center gap-3">
          <SocialButton provider="Google" onClick={() => navigate('/dashboard')} />
          <SocialButton provider="Apple" onClick={() => navigate('/dashboard')} />
          <SocialButton provider="Facebook" onClick={() => navigate('/dashboard')} />
        </div>

        {/* Footer */}
        <div className="mt-7 text-center text-xs text-purple-200/60">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-300 font-semibold underline">
            Log in
          </Link>
        </div>
      </div>

      {/* Bottom Wave Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-28 nova-wave-bottom pointer-events-none opacity-70"></div>
    </div>
  );
};

export default SignUpPage;