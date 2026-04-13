import { useNavigate } from 'react-router-dom';
import { Rocket, BarChart3, ShieldCheck, ArrowRight, Quote } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen text-white bg-dark aurora-landing antialiased selection:bg-gold-primary selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold font-serif tracking-tighter title-gold">SXT</span>
              <span className="text-lg font-medium text-white/90 hidden sm:block border-l border-white/20 pl-2 ml-1">Tradev SpaceX</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-sm uppercase tracking-wider hover:text-[var(--gold-primary)] transition">Home</a>
              <a href="#about" className="text-sm uppercase tracking-wider hover:text-[var(--gold-primary)] transition">About</a>
              <a href="#services" className="text-sm uppercase tracking-wider hover:text-[var(--gold-primary)] transition">Services</a>
              <a href="#testimonials" className="text-sm uppercase tracking-wider hover:text-[var(--gold-primary)] transition">Testimonial</a>
            </div>

            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/login')} className="text-sm font-semibold hover:text-[var(--gold-primary)] transition">
                Log In
              </button>
              <button 
                onClick={() => navigate('/register')} 
                className="bg-gradient-to-r from-[var(--gold-primary)] to-[#b08d2b] hover:from-[#f1c40f] hover:to-[var(--gold-primary)] text-black text-sm px-5 py-2 font-bold rounded-xl transition duration-300 transform hover:scale-105 shadow-[0_0_15px_var(--gold-glow)]"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 title-gold drop-shadow-lg">
              Welcome To <br/>SpaceX Trading
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl bg-black/20 p-4 rounded-2xl backdrop-blur-sm border border-white/5">
              Inovasi dalam Kecepatan Cahaya: Melalui roket pakai ulang, internet Starlink, hingga misi kolonialisasi Mars, <strong>SpaceX</strong> memimpin era antariksa baru. Meskipun SpaceX belum melantai di bursa publik, ekosistem investasinya telah membuka berbagai peluang portofolio masa depan.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate('/login')} className="btn btn-primary px-8 py-3 rounded-xl text-lg w-full sm:w-auto">
                Mulai Trading
              </button>
              <button onClick={() => navigate('/register')} className="bg-transparent border-2 border-[var(--gold-primary)] text-white hover:bg-[var(--gold-primary)] hover:text-black px-8 py-3 rounded-xl font-bold text-lg transition duration-300 w-full sm:w-auto">
                Buka Akun Gratis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Info Valid Section */}
      <section id="about" className="py-20 relative z-10 border-t border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold title-gold mb-4">Investasi di Masa Depan Antariksa</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Memahami prospek ekonomi ruang angkasa senilai triliunan dolar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="landing-card group">
              <div className="w-14 h-14 rounded-full bg-[var(--gold-glow)] flex items-center justify-center mb-6 border border-[var(--gold-primary)] text-[var(--gold-primary)] group-hover:scale-110 transition-transform">
                <Rocket size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Ekosistem SpaceX</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                SpaceX (Space Exploration Technologies Corp.) merupakan perusahaan antariksa swasta terbesar saat ini. Valuasinya diperkirakan menembus lebih dari $150 Miliar, didorong oleh Starlink dan peluncuran komersial Falcon 9.
              </p>
            </div>
            
            <div className="landing-card group">
              <div className="w-14 h-14 rounded-full bg-[var(--gold-glow)] flex items-center justify-center mb-6 border border-[var(--gold-primary)] text-[var(--gold-primary)] group-hover:scale-110 transition-transform">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Opsi Akses Indirect</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Karena tidak terdaftar di Wall Street, banyak institusi dan reksa dana antariksa (seperti ETF ARKX) yang memberikan investor akses terhadap industri *aerospace* dan pemasok infrastruktur bagi layanan Starlink.
              </p>
            </div>

            <div className="landing-card group">
              <div className="w-14 h-14 rounded-full bg-[var(--gold-glow)] flex items-center justify-center mb-6 border border-[var(--gold-primary)] text-[var(--gold-primary)] group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Transparansi Reguler</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Data misi, uji coba penerbangan Starship, serta peluncuran muatan dijadwalkan secara publik dan diverifikasi lembaga seperti NASA, menjadikannya industri sentral yang sangat stabil untuk analisis ekonomi jangka menengah-panjang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold title-gold mb-2">Mengapa Memilih Kami?</h2>
              <p className="text-gray-400">Tradev memiliki komitmen mutlak atas kepuasan klien dan eksekusi presisi.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#0c182a] to-[#0a1120] border border-[var(--gold-primary)] border-opacity-30 flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--gold-primary)] rounded-full mix-blend-multiply filter blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Layanan Berorientasi Nasabah</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  Berbeda dari platform pada umumnya, prioritas kami adalah pengalaman pengguna. Tim dukungan kami 100% lokal dan berdedikasi menjawab keluhan, pencairan dana kilat, serta pendampingan langsung secara profesional.
                </p>
              </div>
              <button onClick={() => navigate('/register')} className="text-[var(--gold-primary)] flex items-center font-bold uppercase text-sm tracking-wider w-max relative z-10">
                Lihat Selengkapnya <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#0a1120] to-black border border-[var(--gold-primary)] border-opacity-10 flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-[80px] opacity-10 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Teknologi Mutakhir</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  Dibangun atas infrastruktur *cloud* responsif dan sistem perlindungan dana enkripsi tingkat tinggi yang menjamin perdagangan *zero latency* untuk mengeksekusi portofolio satelit dan *aerospace*.
                </p>
              </div>
              <button onClick={() => navigate('/register')} className="text-[var(--gold-primary)] flex items-center font-bold uppercase text-sm tracking-wider w-max relative z-10">
                Eksplorasi Platform <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section (Indonesian) */}
      <section id="testimonials" className="py-24 relative z-10 border-t border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold title-gold mb-6">Testimonial Pengguna</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Mendengar langsung dari klien elit kami di Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="testimonial-card">
              <Quote className="absolute top-6 right-6 text-[var(--gold-primary)] opacity-20" size={48} />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--gold-primary)] to-amber-900 flex items-center justify-center font-bold text-lg">AD</div>
                <div>
                  <h4 className="font-bold text-white">Andi Darmawan</h4>
                  <span className="text-xs text-[var(--gold-primary)] uppercase tracking-wider">Investor Institusi</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-loose italic">
                "Tradev memberikan perspektif dan wawasan yang sangat jarang ditemukan. Khususnya untuk melihat celah partner potensial perusahaan seperti SpaceX. Aplikasinya sangat kencang dan customer service di Indonesia luar biasa informatif."
              </p>
            </div>

            <div className="testimonial-card">
              <Quote className="absolute top-6 right-6 text-[var(--gold-primary)] opacity-20" size={48} />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--gold-primary)] to-amber-900 flex items-center justify-center font-bold text-lg">RS</div>
                <div>
                  <h4 className="font-bold text-white">Rina Setiawati</h4>
                  <span className="text-xs text-[var(--gold-primary)] uppercase tracking-wider">Trader & Analis</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-loose italic">
                "Tampilannya mewahnya tidak sekadar *gimmick*. Eksekusi transaksi sangat presisi, plus sistem keamanannya meyakinkan. Yang paling wow, akses informasi mengenai industri *aerospace* benar-benar *real-time* dan terkurasi."
              </p>
            </div>

            <div className="testimonial-card">
              <Quote className="absolute top-6 right-6 text-[var(--gold-primary)] opacity-20" size={48} />
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--gold-primary)] to-amber-900 flex items-center justify-center font-bold text-lg">BM</div>
                <div>
                  <h4 className="font-bold text-white">Budi Mahmud</h4>
                  <span className="text-xs text-[var(--gold-primary)] uppercase tracking-wider">Portfolio Manager</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-loose italic">
                "Proses verifikasinya mudah karena didukung identitas Google. Begitu masuk, UI-nya membuat saya betah. Withdrawal saldo via QRIS juga tidak pernah lebih dari 5 menit masuk ke rekening pribadi saya. Highly recommended!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/80 py-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <div>
            <span className="text-2xl font-bold font-serif title-gold">SXT</span>
            <span className="text-sm text-gray-500 ml-2">© 2026 Tradev SpaceX Trading. All Rights Reserved.</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-[var(--gold-primary)] transition">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--gold-primary)] transition">Terms of Service</a>
            <a href="#" className="hover:text-[var(--gold-primary)] transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
