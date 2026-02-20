export const revalidate = 0;

import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import Header from '@/components/Header'; // Ortak Header'ımızı dahil ettik

export default async function MenuPage() {
    // Supabase'den eski fiyatı da (old_price) içerecek şekilde verileri çekiyoruz
    const { data: categories } = await supabase
        .from('categories')
        .select(`
      id,
      name,
      products ( id, name, description, price, old_price, image_url, is_active )
    `)
        .order('sort_order');

    // Sadece içinde aktif ürün olan kategorileri filtreleyelim ki boş başlıklar görünmesin
    const activeCategories = categories?.filter(c =>
        c.products.some((p: any) => p.is_active)
    ) || [];

    return (
        <main className="min-h-screen bg-kivu-cream font-sans pb-32 scroll-smooth">

            {/* --- 1. ORTAK HEADER --- */}
            <Header />

            {/* --- 2. YATAY KATEGORİ MENÜSÜ (Ana Header'ın hemen altına yapışır) --- */}
            <div className="sticky top-[70px] md:top-[80px] z-[90] bg-kivu-cream/95 backdrop-blur-md border-b border-kivu-light shadow-sm py-4 px-4 overflow-x-auto whitespace-nowrap hide-scrollbar flex gap-3">
                {activeCategories.map((cat) => (
                    <a
                        key={`nav-${cat.id}`}
                        href={`#cat-${cat.id}`}
                        className="inline-block px-6 py-2 bg-white text-kivu font-black text-xs uppercase tracking-widest rounded-full border border-kivu-light hover:border-kivu-vibrant hover:text-kivu-vibrant transition-all shadow-sm"
                    >
                        {cat.name}
                    </a>
                ))}
            </div>

            {/* --- ÜRÜN LİSTESİ --- */}
            <div className="max-w-2xl mx-auto px-4 mt-8">
                {activeCategories.map((category) => (
                    // scroll-mt-44 : Butonlara basınca başlığın yapışkan menülerin altında kalmaması için boşluk bırakır
                    <div key={category.id} id={`cat-${category.id}`} className="mb-14 scroll-mt-44">

                        {/* Kategori Başlığı */}
                        <div className="flex items-center gap-4 mb-6">
                            <h2 className="text-2xl font-black text-kivu tracking-tight pl-3 border-l-4 border-kivu-vibrant">
                                {category.name}
                            </h2>
                        </div>

                        {/* İştah Açıcı Ürün Kartları */}
                        <div className="grid grid-cols-1 gap-5">
                            {category.products
                                .filter((p: any) => p.is_active)
                                .map((product: any) => (
                                    <Link
                                        href={`/menu/${product.id}`}
                                        key={product.id}
                                        className="bg-white rounded-[1.5rem] p-3 shadow-sm border border-kivu-light flex gap-4 hover:shadow-xl hover:border-kivu-vibrant/40 transition-all duration-300 group"
                                    >
                                        {/* Sol Taraf: Büyük ve Şık Görsel */}
                                        <div className="w-32 h-32 md:w-40 md:h-40 relative rounded-2xl overflow-hidden bg-kivu-cream flex-shrink-0 shadow-inner">
                                            {product.image_url ? (
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-kivu/20">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">KIVU</span>
                                                </div>
                                            )}

                                            {/* Eğer indirim varsa görselin üstüne şık bir "Fırsat" etiketi atalım */}
                                            {product.old_price && (
                                                <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-md uppercase tracking-wider">
                                                    İndirim
                                                </div>
                                            )}
                                        </div>

                                        {/* Sağ Taraf: Ürün Detayları ve Fiyat */}
                                        <div className="flex flex-col justify-center flex-1 py-1 pr-2">
                                            <h3 className="text-lg md:text-xl font-black text-kivu leading-tight mb-1 group-hover:text-kivu-vibrant transition-colors">
                                                {product.name}
                                            </h3>
                                            <p className="text-xs md:text-sm text-gray-500 font-medium line-clamp-2 leading-relaxed mb-auto">
                                                {product.description}
                                            </p>

                                            {/* Fiyat Alanı (Eski Fiyat Çizili, Yeni Fiyat Vurgulu) */}
                                            <div className="flex items-end gap-2 mt-3">
                                                {product.old_price && (
                                                    <span className="text-sm font-bold text-gray-400 line-through mb-[2px]">
                                                        {product.old_price} ₺
                                                    </span>
                                                )}
                                                <span className="text-xl font-black text-kivu-vibrant">
                                                    {product.price} <span className="text-sm">₺</span>
                                                </span>
                                            </div>
                                        </div>

                                    </Link>
                                ))}
                        </div>

                    </div>
                ))}
            </div>

            {/* CSS: Kaydırma Çubuğunu Gizlemek İçin */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

        </main>
    );
}