import { useState } from "react";
import { Link } from "react-router";
import { Shield, Mail, ArrowLeft, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: handle forgot-password logic
    console.log({ email });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 sm:p-10">
          {/* Brand */}
          <div className="flex items-center gap-3 mb-8">
            <Shield className="w-8 h-8" style={{ color: "#1E293B" }} />
            <span
              className="text-xl font-bold"
              style={{ color: "#1E293B" }}
            >
              BMS
            </span>
          </div>

          {!submitted ? (
            <>
              <h2
                className="text-2xl font-bold mb-1"
                style={{ color: "#334155" }}
              >
                ลืมรหัสผ่าน
              </h2>
              <p className="text-sm text-slate-400 mb-8">
                กรอกอีเมลของคุณเพื่อรับลิงก์รีเซ็ตรหัสผ่าน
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
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none transition-colors"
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

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90 active:opacity-80"
                  style={{ backgroundColor: "#0284C7" }}
                >
                  ส่งลิงก์รีเซ็ตรหัสผ่าน
                </button>
              </form>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-6">
              <div className="flex justify-center mb-4">
                <CheckCircle
                  className="w-14 h-14"
                  style={{ color: "#0D9488" }}
                  strokeWidth={1.5}
                />
              </div>
              <h2
                className="text-xl font-bold mb-2"
                style={{ color: "#334155" }}
              >
                ส่งลิงก์เรียบร้อยแล้ว
              </h2>
              <p className="text-sm text-slate-400 mb-6 max-w-xs mx-auto">
                กรุณาตรวจสอบอีเมล{" "}
                <span className="font-medium" style={{ color: "#334155" }}>
                  {email}
                </span>{" "}
                เพื่อรีเซ็ตรหัสผ่านของคุณ
              </p>
            </div>
          )}

          {/* Back to login */}
          <Link
            to="/auth/login"
            className="flex items-center justify-center gap-1.5 mt-6 text-sm font-medium hover:underline"
            style={{ color: "#0284C7" }}
          >
            <ArrowLeft className="w-4 h-4" />
            กลับไปหน้าเข้าสู่ระบบ
          </Link>

          <p className="text-center text-xs text-slate-400 mt-8">
            &copy; 2026 BMS &mdash; Enterprise Project Governance Control System
          </p>
        </div>
      </div>
    </div>
  );
}
