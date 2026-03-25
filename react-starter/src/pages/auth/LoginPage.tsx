import { useState } from "react";
import { Link } from "react-router";
import { Shield, Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: handle login logic
    console.log({ email, password, rememberMe });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex min-h-[540px]">
        {/* Left - Brand Illustration */}
        <div
          className="hidden md:flex md:w-1/2 flex-col items-center justify-center p-10 text-white gap-6"
          style={{ backgroundColor: "#1E293B" }}
        >
          <div className="flex items-center justify-center w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm">
            <Shield className="w-14 h-14 text-white" strokeWidth={1.5} />
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-center">
            BMS
          </h1>

          <p className="text-center text-sm leading-relaxed text-slate-300 max-w-xs">
            Enterprise Project Governance
            <br />
            Control System
          </p>

          <div className="mt-4 w-16 h-0.5 rounded-full bg-white/20" />
        </div>

        {/* Right - Login Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-8 sm:p-10">
          {/* Mobile brand */}
          <div className="md:hidden flex items-center gap-3 mb-8">
            <Shield className="w-8 h-8" style={{ color: "#1E293B" }} />
            <span
              className="text-xl font-bold"
              style={{ color: "#1E293B" }}
            >
              BMS
            </span>
          </div>

          <h2
            className="text-2xl font-bold mb-1"
            style={{ color: "#334155" }}
          >
            เข้าสู่ระบบ
          </h2>
          <p className="text-sm text-slate-400 mb-8">
            กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "#334155" }}
              >
                อีเมล
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@company.com"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none transition-colors focus:ring-2"
                  style={{
                    border: "1px solid #E2E8F0",
                    color: "#334155",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "#0284C7")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "#E2E8F0")
                  }
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "#334155" }}
              >
                รหัสผ่าน
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg text-sm outline-none transition-colors"
                  style={{
                    border: "1px solid #E2E8F0",
                    color: "#334155",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "#0284C7")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "#E2E8F0")
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0284C7]"
                  style={{ accentColor: "#0284C7" }}
                />
                <span className="text-sm" style={{ color: "#334155" }}>
                  จดจำฉัน
                </span>
              </label>

              <Link
                to="/auth/forgot-password"
                className="text-sm font-medium hover:underline"
                style={{ color: "#0284C7" }}
              >
                ลืมรหัสผ่าน?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90 active:opacity-80"
              style={{ backgroundColor: "#0284C7" }}
            >
              เข้าสู่ระบบ
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-8">
            &copy; 2026 BMS &mdash; Enterprise Project Governance Control System
          </p>
        </div>
      </div>
    </div>
  );
}
