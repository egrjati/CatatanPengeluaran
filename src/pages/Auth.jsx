import { useState } from "react";
import { login } from "@/api/auth.js";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import RobotPoster from "@/assets/image/robot_poster.png";
import PesanError from "@/components/ui/PesanError";
import { inputClass, tombolUtama } from "@/components/ui/gaya";

const layoutVars = {
  "--cell": "round(clamp(24px, min(100vw / 32, 100svh / 20), 45px), 1px)",
  "--card-h": "round(down, 100svh - var(--cell) * 4, var(--cell))",
  "--card-w":
    "round(down, min(100vw - var(--cell) * 4, var(--card-h) * 1.9), var(--cell))",
};

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setPass] = useState(false);
  const [error, setError] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newError = {};

    if (email.trim() === "") {
      newError.email = "Email wajib diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newError.email = "Format email tidak sesuai";
    }

    if (password.trim() === "") {
      newError.password = "Password wajib diisi";
    } else if (password.length < 8) {
      newError.password = "Password minimal 8 karakter";
    }

    setError(newError);
    if (Object.keys(newError).length > 0) return;

    try {
      const hasil = await login({ email, password });
      localStorage.setItem("token", hasil.token);
      navigate("/Home");
    } catch (err) {
      setError({ server: err.message });
    }
  };

  const pesanError = error.email || error.password || error.server;

  return (
    <div
      style={layoutVars}
      className="fixed inset-0 grid place-items-center overflow-hidden bg-kertas bg-[linear-gradient(to_right,#ebe8e2_1px,transparent_1px),linear-gradient(to_bottom,#ebe8e2_1px,transparent_1px)] bg-size-[var(--cell)_var(--cell)] bg-position-[calc((100vw-var(--card-w))/2)_calc((100svh-var(--card-h))/2)] p-4 md:p-0"
    >
      {/* Kartu split: kiri form, kanan gambar (desktop) */}
      <div className="grid size-full grid-rows-1 overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm md:h-(--card-h) md:w-(--card-w) md:grid-cols-2">
        {/* Kiri: form */}
        <div className="relative flex min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-6 py-10 sm:px-12">
          <div className="m-auto w-full max-w-sm">
            {/* title */}
            <div className="text-center">
              <h1 className="text-4xl font-semibold tracking-tight text-neutral-800">
                Catatan Pengeluaran
              </h1>
              <p className="mt-2 text-neutral-500">
                Catat pengeluaran harianmu
              </p>
            </div>

            {/* form */}
            <form
              noValidate
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col"
            >
              <label htmlFor="email" className="mb-1 text-sm text-neutral-800">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError((prev) => ({ ...prev, email: "" }));
                }}
                className={inputClass(error.email)}
              />

              <label
                htmlFor="password"
                className="mb-1 mt-3 text-sm text-neutral-800"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError((prev) => ({ ...prev, pw: "" }));
                  }}
                  className={`${inputClass(error.pw)} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setPass((prev) => !prev)}
                  aria-label={
                    showPass ? "Sembunyikan password" : "Tampilkan password"
                  }
                  aria-pressed={showPass}
                  className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* slot pesan error (tinggi tetap) */}
              <PesanError pesan={pesanError} />

              <button type="submit" className={tombolUtama}>
                Masuk
              </button>
            </form>

            {/* daftar */}
            <p className="mt-6 text-center text-sm text-neutral-500">
              Belum punya akun?{" "}
              <Link
                to="/register"
                className="font-medium text-neutral-800 hover:underline"
              >
                Daftar
              </Link>
            </p>
          </div>
        </div>

        {/* Kanan: panel gambar (desktop) */}
        <div className="relative hidden overflow-hidden bg-neutral-100 md:block">
          <img
            src={RobotPoster}
            alt="Poster"
            className="object-cover size-full"
          />
        </div>
      </div>
    </div>
  );
}
export default Auth;
