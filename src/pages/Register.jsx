import { useState } from "react";
import { register } from "@/api/auth.js";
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

function Register() {
  const [daftarEmail, setDaftarEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState({});
  const [showPass, setPass] = useState(false);
  const [paham, setPaham] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErr = {};

    // Name
    if (name.trim() === "") {
      newErr.name = "Nama wajib diisi";
    } else if (!/^[A-Za-z\s]+$/.test(name)) {
      newErr.name = "Nama tidak valid";
    }

    // Email
    if (daftarEmail.trim() === "") {
      newErr.daftarEmail = "Email wajib diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(daftarEmail.trim())) {
      newErr.daftarEmail = "Format tidak valid";
    }

    // Pw
    if (sandi.trim() === "") {
      newErr.sandi = "Password wajib diisi";
    } else if (sandi.length < 8) {
      newErr.sandi = "Minimal 8 karakter";
    }

    // checkbox
    if (!paham) {
      newErr.paham = "Kamu harus menyetujui aturan toko";
    }

    setErr(newErr);
    if (Object.keys(newErr).length > 0) return;

    try {
      await register({
        nama: name,
        email: daftarEmail,
        password: sandi,
      });
      navigate("/");
    } catch (err) {
      setErr({ server: err.message });
    }
  };

  const pesanError = err.name || err.daftarEmail || err.sandi || err.server;

  return (
    <div
      style={layoutVars}
      className="fixed inset-0 grid place-items-center overflow-hidden bg-kertas bg-[linear-gradient(to_right,#ebe8e2_1px,transparent_1px),linear-gradient(to_bottom,#ebe8e2_1px,transparent_1px)] bg-size-[var(--cell)_var(--cell)] bg-position-[calc((100vw-var(--card-w))/2)_calc((100svh-var(--card-h))/2)] p-4 md:p-0"
    >
      {/* Kartu split (cermin dari login): kiri gambar (desktop), kanan form */}
      <div className="grid size-full grid-rows-1 overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm md:h-(--card-h) md:w-(--card-w) md:grid-cols-2">
        {/* Kanan: form (di kode tetap pertama, digeser dengan order) */}
        <div className="relative flex min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-6 py-4 sm:px-12 md:order-2">
          <div className="m-auto w-full max-w-sm">
            {/* title */}
            <div className="text-center">
              <h1 className="text-3xl font-semibold tracking-tight text-neutral-800">
                Buat Akun Baru
              </h1>
              <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-orange-500" />
            </div>

            {/* form */}
            <form
              noValidate
              onSubmit={handleSubmit}
              className="mt-5 flex flex-col"
            >
              <label htmlFor="name" className="mb-1 text-sm text-neutral-800">
                Nama Lengkap
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErr((prev) => ({ ...prev, name: "" }));
                }}
                className={inputClass(err.name)}
              />

              <label
                htmlFor="email"
                className="mb-1 mt-3 text-sm text-neutral-800"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={daftarEmail}
                onChange={(e) => {
                  setDaftarEmail(e.target.value);
                  setErr((prev) => ({ ...prev, daftarEmail: "" }));
                }}
                className={inputClass(err.daftarEmail)}
              />

              <label
                htmlFor="password"
                className="mb-1 mt-3 text-sm text-neutral-800"
              >
                Kata sandi
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  autoComplete="new-password"
                  value={sandi}
                  onChange={(e) => {
                    setSandi(e.target.value);
                    setErr((prev) => ({ ...prev, sandi: "" }));
                  }}
                  className={`${inputClass(err.sandi)} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setPass((prev) => !prev)}
                  aria-label={
                    showPass ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                  }
                  aria-pressed={showPass}
                  className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* setuju */}
              <label
                htmlFor="setuju"
                className="mt-3 flex items-start gap-2 text-xs text-neutral-500"
              >
                <input
                  id="setuju"
                  type="checkbox"
                  checked={paham}
                  onChange={(e) => {
                    setPaham(e.target.checked);
                    setErr((prev) => ({ ...prev, paham: "" }));
                  }}
                  className="mt-0.5 size-4 shrink-0 cursor-pointer accent-orange-500"
                />
                <span>
                  Saya setuju dengan{" "}
                  <a
                    href="#"
                    className="font-medium text-neutral-800 hover:underline"
                  >
                    Syarat Layanan
                  </a>{" "}
                  &{" "}
                  <a
                    href="#"
                    className="font-medium text-neutral-800 hover:underline"
                  >
                    Kebijakan Privasi
                  </a>
                </span>
              </label>

              {/* slot pesan error (tinggi tetap) */}
              <PesanError pesan={pesanError} />

              <button
                type="submit"
                value={handleSubmit}
                disabled={!paham}
                className={tombolUtama}
              >
                Daftar
              </button>
            </form>

            {/* masuk */}
            <p className="mt-3 text-center text-sm text-neutral-500">
              Sudah punya akun?{" "}
              <Link
                to="/"
                className="font-medium text-neutral-800 hover:underline"
              >
                Masuk
              </Link>
            </p>
          </div>
        </div>

        {/* Kiri: panel gambar (desktop) */}
        <div className="relative hidden overflow-hidden bg-neutral-100 md:order-1 md:block">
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
export default Register;
