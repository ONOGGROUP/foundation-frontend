
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HeartHandshake,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        navigate("/dashboard");

    } catch (error) {
        console.error("Login Error:", error);
        alert("Unable to connect to server");
    }
};

  return (
    <div className="min-h-screen flex bg-slate-50">

      {/* Left Branding Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#123D35] 
        relative overflow-hidden p-14 flex-col justify-between text-white">

        <div className="absolute w-96 h-96 bg-emerald-500/10 
          rounded-full -top-32 -right-20" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="bg-white p-3 rounded-xl">
              <HeartHandshake className="text-[#176B50]" size={30} />
            </div>
            <div>
             
              <p className="text-xs tracking-[4px] text-emerald-200">
                FOUNDATION
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <span className="text-emerald-300 font-semibold text-sm uppercase tracking-widest">
            Welcome  Foundation
          </span>

          <h2 className="text-5xl font-bold leading-tight mt-5 mb-6">
            Empowering Lives,
            <span className="text-emerald-300">
              {" "}Building Futures.
            </span>
          </h2>

          <p className="text-emerald-100/80 text-lg leading-8">
            Together, we can create a better tomorrow through
            education, care and community development.
          </p>

          <div className="flex gap-4 mt-10">
            <div className="w-12 h-1 bg-emerald-300 rounded-full" />
            <div className="w-5 h-1 bg-emerald-300/40 rounded-full" />
            <div className="w-5 h-1 bg-emerald-300/40 rounded-full" />
          </div>
        </div>

        <p className="relative z-10 text-emerald-100/60 text-sm">
          © 2026  Foundation. All rights reserved.
        </p>
      </div>

      {/* Right Login Section */}
      <div className="w-full lg:w-1/2 flex items-center 
        justify-center p-6 sm:p-12">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-12">
            <div className="bg-[#176B50] p-3 rounded-xl">
              <HeartHandshake className="text-white" size={28} />
            </div>
            <div>
              
              <p className="text-xs tracking-widest text-emerald-700">
                FOUNDATION
              </p>
            </div>
          </div>

          <div className="mb-9">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl
              flex items-center justify-center mb-6">
              <ShieldCheck className="text-[#176B50]" size={30} />
            </div>

            <h2 className="text-3xl font-bold text-slate-800">
              Welcome Back!
            </h2>

            <p className="text-slate-500 mt-2">
              Please enter your details to sign in to your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold
                text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2
                  -translate-y-1/2 text-slate-400" size={19} />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@nirmala.org"
                  required
                  className="w-full pl-12 pr-4 py-3.5
                    border border-slate-200 rounded-xl
                    outline-none focus:border-[#176B50]
                    focus:ring-4 focus:ring-emerald-500/10
                    transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sm font-semibold text-[#176B50]
                    hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2
                  -translate-y-1/2 text-slate-400" size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-12 py-3.5
                    border border-slate-200 rounded-xl
                    outline-none focus:border-[#176B50]
                    focus:ring-4 focus:ring-emerald-500/10
                    transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2
                    -translate-y-1/2 text-slate-400"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-[#176B50] w-4 h-4"
              />
              <label htmlFor="remember"
                className="text-sm text-slate-600">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center
                gap-3 bg-[#176B50] hover:bg-[#12583F]
                text-white font-semibold py-4 rounded-xl
                shadow-lg shadow-emerald-900/10
                transition duration-300"
            >
              Sign In
              <ArrowRight size={19} />
            </button>

          </form>

          <div className="mt-10 pt-6 border-t border-slate-200">
            <div className="flex justify-center items-center
              gap-2 text-slate-400 text-sm">
              <ShieldCheck size={17} />
              Secure Admin Access
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
