"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ChevronRight,
  BarChart3,
  ShieldCheck,
  Zap,
  Globe,
  LayoutDashboard,
  Users,
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  Star,
  Layers,
  MousePointer2,
} from "lucide-react";

const App = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState("monthly");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["home", "features", "solutions", "pricing"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveTab(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const NavItem = ({ id, label }) => (
    <button
      onClick={() => scrollTo(id)}
      className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
        activeTab === id
          ? "text-blue-600"
          : "text-slate-600 hover:text-slate-900"
      }`}
    >
      {label}
      {activeTab === id && (
        <motion.div
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
          initial={false}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#FDFDFF] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-700">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "py-3" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`relative flex items-center justify-between px-6 py-2 rounded-2xl transition-all duration-500 ${
              isScrolled
                ? "bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]"
                : "bg-transparent"
            }`}
          >
            <div
              className="flex items-center gap-2 group cursor-pointer"
              onClick={() => scrollTo("home")}
            >
              <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <Layers className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
                Twinnies Market<span className="text-blue-600">.</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-2 bg-slate-100/50 p-1 rounded-xl border border-slate-200/50">
              <NavItem id="home" label="Beranda" />
              <NavItem id="features" label="Fitur" />
              <NavItem id="solutions" label="Solusi" />
              <NavItem id="pricing" label="Harga" />
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button className="text-sm font-medium text-slate-600 hover:text-slate-900 px-4">
                Masuk
              </button>
              <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-all hover:shadow-xl hover:shadow-slate-200 active:scale-95">
                Mulai Gratis
              </button>
            </div>

            <button
              className="md:hidden p-2 text-slate-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {["home", "features", "solutions", "pricing"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className="text-2xl font-semibold text-slate-800 capitalize"
                >
                  {item === "home"
                    ? "Beranda"
                    : item === "features"
                      ? "Fitur"
                      : item === "solutions"
                        ? "Solusi"
                        : "Harga"}
                </button>
              ))}
              <hr className="border-slate-100" />
              <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">
                Mulai Sekarang
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section
        id="home"
        className="relative pt-32 pb-20 overflow-hidden lg:pt-48 lg:pb-32"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100/40 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-[-5%] w-[40%] h-[40%] bg-indigo-100/30 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold tracking-widest uppercase"
            >
              <Zap className="w-3 h-3 fill-blue-700" />
              Visi Baru Manajemen Data
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
            >
              Kelola Infrastruktur Anda Dengan{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Presisi Digital.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto"
            >
              Platform manajemen aset tercanggih untuk perusahaan skala
              enterprise. Integrasikan alur kerja, otomatisasi laporan, dan
              tingkatkan efisiensi hingga 40%.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <button className="group px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-2xl shadow-slate-300 hover:bg-slate-800 transition-all flex items-center gap-2">
                Coba Demo Gratis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Pelajari Lebih Lanjut
              </button>
            </motion.div>

            {/* Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative mt-20 p-2 md:p-4 bg-white/40 backdrop-blur-md border border-white/50 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden"
            >
              <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-inner">
                <div className="h-10 bg-slate-50/50 border-b border-slate-100 flex items-center px-4 gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000"
                  alt="Dashboard Preview"
                  className="w-full h-auto object-cover opacity-90"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-[0.2em] mb-10">
            Dipercaya Oleh Pemimpin Industri Dunia
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-bold flex items-center gap-2">
              <Globe className="w-6 h-6" /> GLOBALTECH
            </div>
            <div className="text-2xl font-bold flex items-center gap-2">
              <Zap className="w-6 h-6" /> NEXUS
            </div>
            <div className="text-2xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-6 h-6" /> SECURE-X
            </div>
            <div className="text-2xl font-bold flex items-center gap-2">
              <BarChart3 className="w-6 h-6" /> ANALYTIKA
            </div>
            <div className="text-2xl font-bold flex items-center gap-2">
              <Layers className="w-6 h-6" /> QUANTUM
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                  Satu Platform, <br />
                  Kemungkinan Tak Terbatas.
                </h2>
                <p className="text-slate-500 text-lg">
                  Kami merancang Twinnies Market untuk menjadi tulang punggung
                  digital perusahaan Anda. Setiap fitur dibangun dengan fokus
                  pada kecepatan dan kemudahan penggunaan.
                </p>
              </div>

              <div className="grid gap-6">
                {[
                  {
                    icon: <BarChart3 className="w-6 h-6 text-blue-600" />,
                    title: "Analisis Real-Time",
                    desc: "Pantau setiap metrik penting secara instan dengan dashboard interaktif.",
                  },
                  {
                    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
                    title: "Keamanan Enterprise",
                    desc: "Enkripsi end-to-end dengan sertifikasi keamanan tingkat militer.",
                  },
                  {
                    icon: <Users className="w-6 h-6 text-amber-600" />,
                    title: "Kolaborasi Tim",
                    desc: "Berikan akses terbatas dan kelola tim dalam satu lingkungan terpusat.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 10 }}
                    className="flex gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm"
                  >
                    <div className="shrink-0 w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 rounded-[3rem] blur-2xl -z-10" />
              <div className="bg-white p-4 rounded-[2.5rem] shadow-xl border border-slate-100">
                <div className="space-y-4">
                  <div className="h-64 bg-slate-100 rounded-2xl animate-pulse" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-32 bg-blue-50 rounded-2xl animate-pulse" />
                    <div className="h-32 bg-indigo-50 rounded-2xl animate-pulse" />
                  </div>
                  <div className="h-12 bg-slate-50 rounded-xl animate-pulse" />
                </div>
                {/* Overlay Card */}
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  className="absolute -bottom-6 -left-6 p-6 bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-[240px]"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="text-emerald-600 w-6 h-6" />
                    </div>
                    <div className="text-sm">
                      <p className="font-bold">Laporan Selesai</p>
                      <p className="text-slate-400">Baru Saja</p>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-emerald-500"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section (Tabs) */}
      <section id="solutions" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold">
              Solusi Untuk Setiap Departemen
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Kami menyediakan ekosistem yang fleksibel untuk berbagai kebutuhan
              bisnis Anda.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {["Manufaktur", "Teknologi", "Logistik", "Retail"].map((tab) => (
              <button
                key={tab}
                className="px-8 py-3 rounded-xl font-medium transition-all border border-slate-200 hover:bg-slate-50 text-slate-600 focus:bg-slate-900 focus:text-white focus:border-slate-900"
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="group p-8 bg-white border border-slate-100 rounded-3xl hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {i === 1 ? (
                    <LayoutDashboard />
                  ) : i === 2 ? (
                    <Globe />
                  ) : (
                    <Zap />
                  )}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900">
                  Manajemen Aset {i}
                </h3>
                <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                  Optimalkan rantai pasok dengan pemantauan aset otomatis yang
                  terhubung langsung ke ERP perusahaan.
                </p>
                <button className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  Lihat Detail <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-24 bg-slate-900 text-white rounded-[3rem] mx-4 my-8 overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Investasi Untuk Masa Depan
            </h2>
            <div className="flex items-center justify-center gap-4">
              <span
                className={`text-sm ${billingCycle === "monthly" ? "text-white" : "text-slate-400"}`}
              >
                Bulanan
              </span>
              <button
                onClick={() =>
                  setBillingCycle(
                    billingCycle === "monthly" ? "yearly" : "monthly",
                  )
                }
                className="w-14 h-7 bg-slate-800 rounded-full relative p-1 transition-all"
              >
                <div
                  className={`w-5 h-5 bg-blue-500 rounded-full transition-all duration-300 ${billingCycle === "yearly" ? "translate-x-7" : "translate-x-0"}`}
                />
              </button>
              <span
                className={`text-sm ${billingCycle === "yearly" ? "text-white" : "text-slate-400"}`}
              >
                Tahunan (Hemat 20%)
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic */}
            <div className="p-8 bg-slate-800/50 backdrop-blur-md rounded-[2.5rem] border border-slate-700/50 flex flex-col">
              <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-4">
                Startup
              </p>
              <div className="mb-8">
                <span className="text-4xl font-bold">$19</span>
                <span className="text-slate-400">/bulan</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  "Hingga 5 Pengguna",
                  "Dasbor Dasar",
                  "Penyimpanan 10GB",
                  "Dukungan Email",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-500" /> {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 bg-slate-700 rounded-2xl font-bold hover:bg-slate-600 transition-all">
                Pilih Paket
              </button>
            </div>

            {/* Popular */}
            <div className="p-8 bg-blue-600 rounded-[2.5rem] border border-blue-400 shadow-2xl shadow-blue-900/20 relative flex flex-col scale-105">
              <div className="absolute top-6 right-8 bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
                Populer
              </div>
              <p className="text-white/80 font-bold text-xs uppercase tracking-widest mb-4">
                Pro Business
              </p>
              <div className="mb-8">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-white/60">/bulan</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  "Pengguna Tak Terbatas",
                  "Advanced Analytics",
                  "Penyimpanan 100GB",
                  "Dukungan 24/7",
                  "Integrasi API",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-sm text-white"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-200" /> {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 bg-white text-blue-600 rounded-2xl font-bold hover:bg-slate-100 transition-all shadow-xl">
                Mulai Sekarang
              </button>
            </div>

            {/* Enterprise */}
            <div className="p-8 bg-slate-800/50 backdrop-blur-md rounded-[2.5rem] border border-slate-700/50 flex flex-col">
              <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-4">
                Enterprise
              </p>
              <div className="mb-8">
                <span className="text-4xl font-bold">$99</span>
                <span className="text-slate-400">/bulan</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {[
                  "Fitur Kustom",
                  "Keamanan SSO",
                  "Server Dedicated",
                  "Manager Akun Pribadi",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-500" /> {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 bg-slate-700 rounded-2xl font-bold hover:bg-slate-600 transition-all">
                Hubungi Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Layers className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">
                  Twinnies Market.
                </span>
              </div>
              <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
                Membangun masa depan infrastruktur digital dengan teknologi
                terdepan untuk efisiensi maksimal.
              </p>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 bg-slate-50 rounded-full border border-slate-200 flex items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors"
                  >
                    <div className="w-4 h-4 bg-slate-400 rounded-sm" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="font-bold text-slate-900">Produk</h5>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer">Fitur</li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Integrasi
                </li>
                <li className="hover:text-blue-600 cursor-pointer">Update</li>
                <li className="hover:text-blue-600 cursor-pointer">Harga</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="font-bold text-slate-900">Perusahaan</h5>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer">
                  Tentang Kami
                </li>
                <li className="hover:text-blue-600 cursor-pointer">Karir</li>
                <li className="hover:text-blue-600 cursor-pointer">Blog</li>
                <li className="hover:text-blue-600 cursor-pointer">Kontak</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="font-bold text-slate-900">Legal</h5>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer">
                  Privacy Policy
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Terms of Service
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Cookie Policy
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>
              © 2024 Twinnies Market Global Technologies Inc. All rights
              reserved.
            </p>
            <div className="flex gap-8">
              <span>Status: Operational</span>
              <span>English (US)</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating CTA for Mobile */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: isScrolled ? 0 : 100 }}
        className="fixed bottom-6 right-6 z-50 md:hidden"
      >
        <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center">
          <Zap className="fill-white" />
        </button>
      </motion.div>
    </div>
  );
};

export default App;
