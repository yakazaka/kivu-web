export const revalidate = 0; // Panelden yapılan değişikliklerin anında yansıması için

import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import Header from '@/components/Header';

export default async function Home() {
  // Supabase'den dinamik verileri çekiyoruz
  const { data: aboutUs } = await supabase.from('about_us').select('*').eq('id', 1).single();
  const { data: featuredBeans } = await supabase.from('featured_beans').select('*').order('created_at', { ascending: true });

  return (
    <main className="min-h-screen bg-kivu-cream text-kivu font-sans scroll-smooth">

      {/* 1. HEADER (Bileşenimiz) */}
      <Header />

      {/* 2. HERO SECTION - Kahve Tutkusuna Giriş */}
      <section className="relative flex flex-col items-center justify-center text-center py-24 md:py-40 px-4 overflow-hidden">
        {/* Dekoratif Arka Plan Elemanları */}
        <div className="absolute top-20 -left-10 w-64 h-64 bg-kivu-vibrant/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-10 -right-10 w-80 h-80 bg-kivu/5 rounded-full blur-3xl -z-10"></div>

        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
          Kahveye <br />
          <span className="text-kivu-vibrant">Ruhunu</span> Ver.
        </h1>
        <p className="text-lg md:text-2xl text-gray-600 max-w-3xl mb-12 font-medium leading-relaxed">
          Nitelikli çekirdeklerin hikayesini keşfedin. Kivu, toprağın bereketini fincanınıza taşıyan modern bir kavurma serüvenidir.
        </p>

        <div className="flex flex-col md:flex-row gap-6">
          <Link href="/menu" className="px-10 py-5 bg-kivu text-white font-black rounded-2xl hover:bg-kivu-vibrant transition-all shadow-2xl hover:-translate-y-1 text-center uppercase tracking-widest text-sm">
            DİJİTAL MENÜYÜ AÇ
          </Link>
          <Link href="#cekirdek-menu" className="px-10 py-5 border-4 border-kivu text-kivu font-black rounded-2xl hover:bg-kivu hover:text-white transition-all text-center uppercase tracking-widest text-sm">
            ÇEKİRDEKLERİ İNCELE
          </Link>
        </div>
      </section>

      {/* 3. DİNAMİK HAKKIMIZDA - Hikayemiz */}
      <section id="hakkimizda" className="py-24 px-6 md:px-12 bg-white rounded-[3rem] shadow-inner mx-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">

          {/* Sol: Dinamik Görsel */}
          <div className="md:w-1/2 relative group w-full">
            <div className="absolute -inset-4 bg-kivu-vibrant/20 rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700"></div>
            <div className="relative aspect-[4/5] bg-kivu-cream border-2 border-kivu-light rounded-[2rem] flex items-center justify-center overflow-hidden shadow-2xl">
              {aboutUs?.image_url ? (
                <img src={aboutUs.image_url} alt="Kivu Story" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              ) : (
                <div className="flex flex-col items-center">
                  <span className="text-kivu-vibrant font-black text-2xl tracking-[0.5em] uppercase -rotate-90 mb-4">KIVU</span>
                  <p className="text-xs font-bold text-gray-400">GÖRSEL BEKLENİYOR</p>
                </div>
              )}
            </div>
          </div>

          {/* Sağ: Dinamik Metinler */}
          <div className="md:w-1/2">
            <h2 className="text-kivu-vibrant font-black tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-kivu-vibrant"></span> Mirasımız
            </h2>
            <h3 className="text-4xl md:text-6xl font-black mb-8 text-kivu leading-[1.1] tracking-tight">
              {aboutUs?.title || 'Zanaatla Kavrulmuş Gerçek Lezzet.'}
            </h3>
            <p className="text-gray-600 mb-10 text-xl leading-relaxed whitespace-pre-wrap font-medium">
              {aboutUs?.content || 'Hakkımızda yazısı henüz eklenmemiştir.'}
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
              <div>
                <span className="block text-4xl font-black text-kivu">100%</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Nitelikli Arabica</span>
              </div>
              <div>
                <span className="block text-4xl font-black text-kivu">Taze</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Günlük Kavrum</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. DİNAMİK ÇEKİRDEK MENÜ - Seçkimiz */}
      <section id="cekirdek-menu" className="py-32 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-5xl md:text-7xl font-black text-kivu tracking-tighter leading-none mb-6">Özel Seçki<span className="text-kivu-vibrant">.</span></h2>
              <p className="text-xl text-gray-500 font-medium">Kavurma ustalarımızın dünyanın farklı bölgelerinden seçtiği en karakteristik çekirdekler.</p>
            </div>
            <div className="h-[2px] md:w-1/4 bg-kivu-vibrant/30 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBeans?.map((bean: any) => (
              <div key={bean.id} className="bg-white p-10 rounded-[3rem] shadow-sm border border-kivu-light hover:border-kivu-vibrant hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group flex flex-col">
                <div className="w-16 h-16 bg-kivu-cream rounded-2xl mb-8 flex items-center justify-center group-hover:bg-kivu transition-colors duration-500">
                  <div className="w-3 h-3 bg-kivu-vibrant rounded-full group-hover:scale-150 transition-transform"></div>
                </div>

                <h4 className="text-3xl font-black mb-4 text-kivu group-hover:text-kivu-vibrant transition-colors">{bean.name}</h4>
                <p className="text-gray-500 mb-8 leading-relaxed font-medium flex-1">
                  {bean.description}
                </p>

                {/* Notalar Etiketleri */}
                <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-50">
                  {bean.notes.split(',').map((note: string, idx: number) => (
                    <span key={idx} className="text-[10px] px-3 py-1.5 bg-kivu-cream text-kivu font-black rounded-lg border border-kivu/5 uppercase tracking-widest">
                      {note.trim()}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {(!featuredBeans || featuredBeans.length === 0) && (
              <p className="text-gray-400 font-bold italic col-span-full text-center">Henüz öne çıkan çekirdek eklenmedi.</p>
            )}
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-kivu text-kivu-cream py-20 px-6 text-center rounded-t-[4rem]">
        <div className="text-5xl font-black text-kivu-vibrant mb-8 tracking-tighter">KIVU<span className="text-white">.</span></div>
        <div className="flex justify-center gap-8 mb-12 font-bold text-xs tracking-[0.3em] uppercase opacity-60">
          <Link href="/iletisim" className="hover:text-white transition-colors">İletişim</Link>
          <Link href="/menu" className="hover:text-white transition-colors">Menü</Link>
          <Link href="https://www.instagram.com/kivu.corlu/" className="hover:text-white transition-colors">Instagram</Link>
        </div>
        <div className="w-12 h-1 bg-kivu-vibrant/30 mx-auto mb-8 rounded-full"></div>
        <p className="opacity-40 text-[10px] tracking-[0.5em] uppercase font-bold">© 2026 Kivu Coffee Roastery. Handcrafted Excellence.</p>
      </footer>

    </main>
  );
}