import Link from 'next/link';
import Header from '@/components/Header';

export default function ContactPage() {
    const whatsappNumber = "905376110901";
    const whatsappMessage = encodeURIComponent("Merhaba Kivu! Kahveleriniz hakkında bilgi almak istiyorum.");
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    // Google Haritalar'da Kivu Çorlu'yu tam Kırmızı Pin ile gösteren Embed Linki
    const mapUrl = "https://maps.google.com/maps?q=Kivu+Coffee+Co.,+%C3%87orlu,+Tekirda%C4%9F&t=&z=16&ie=UTF8&iwloc=&output=embed";

    return (
        <main className="min-h-screen bg-kivu-cream font-sans text-kivu flex flex-col">

            <Header />

            <section className="flex-1 py-12 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-12 items-start mt-8">

                {/* SOL TARAF: İLETİŞİM KANALLARI */}
                <div className="w-full lg:w-1/2 space-y-8">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-black mb-4 text-kivu tracking-tighter">Bize Ulaşın.</h1>
                        <p className="text-xl text-gray-500 font-medium leading-relaxed">Kahve kokusunu takip edin veya aşağıdaki kanallardan bizimle iletişime geçin.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">

                        {/* 1. ADRES KARTI */}
                        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-kivu-light flex gap-5 items-start hover:shadow-lg transition-all">
                            <div className="w-14 h-14 bg-kivu-cream rounded-full flex items-center justify-center flex-shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-kivu-vibrant" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-kivu uppercase tracking-widest mb-1 opacity-50">Adres</h3>
                                <p className="text-gray-600 font-bold leading-relaxed">
                                    Şeyh Sinan, Ali Osman Çelebi Blv.<br />
                                    Zemin bağımsız no 1, 59850 Çorlu/Tekirdağ
                                </p>
                            </div>
                        </div>

                        {/* 2. WHATSAPP KARTI */}
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-[2rem] shadow-sm border border-kivu-light flex gap-5 items-center hover:shadow-lg hover:border-[#25D366] transition-all group block">
                            <div className="w-14 h-14 bg-[#25D366]/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366] transition-colors">
                                <svg className="h-7 w-7 text-[#25D366] group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-kivu uppercase tracking-widest mb-1 opacity-50">WhatsApp</h3>
                                <p className="text-xl font-black text-[#25D366]">Mesaj Gönder</p>
                            </div>
                        </a>

                        {/* 3. TELEFON KARTI */}
                        <a href="tel:+905376110901" className="bg-white p-6 rounded-[2rem] shadow-sm border border-kivu-light flex gap-5 items-center hover:shadow-lg hover:border-kivu-vibrant transition-all group block">
                            <div className="w-14 h-14 bg-kivu-cream rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-kivu-vibrant transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-kivu-vibrant group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-kivu uppercase tracking-widest mb-1 opacity-50">Telefon</h3>
                                <p className="text-xl font-black text-kivu">0537 611 09 01</p>
                            </div>
                        </a>

                        {/* 4. INSTAGRAM KARTI */}
                        <a href="https://www.instagram.com/kivu.corlu/" target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-[2rem] shadow-sm border border-kivu-light flex gap-5 items-center hover:shadow-lg hover:border-kivu-vibrant transition-all group block">
                            <div className="w-14 h-14 bg-kivu-cream rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-kivu-vibrant transition-colors">
                                <svg className="h-7 w-7 text-kivu-vibrant group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-kivu uppercase tracking-widest mb-1 opacity-50">Instagram</h3>
                                <p className="text-xl font-black text-kivu">@kivu.corlu</p>
                            </div>
                        </a>
                    </div>
                </div>

                {/* SAĞ TARAF: CANLI HARİTA (PİN İLE) */}
                <div className="w-full lg:w-1/2 h-[500px] lg:h-[700px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white relative lg:sticky lg:top-32">
                    <iframe
                        src={mapUrl}
                        className="w-full h-full"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-gray-200 pointer-events-none">
                        <span className="font-black text-kivu-vibrant text-sm tracking-widest uppercase">Kivu Çorlu</span>
                    </div>
                </div>

            </section>

            <footer className="bg-kivu text-kivu-cream py-12 px-6 text-center rounded-t-[3rem] mt-12">
                <p className="opacity-40 text-[10px] tracking-[0.5em] uppercase font-bold">© 2026 Kivu Coffee Roastery.</p>
            </footer>

        </main>
    );
}