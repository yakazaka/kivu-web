export const revalidate = 0;

import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = {
    params: Promise<{ id: string }> | { id: string };
};

export default async function ProductDetailPage({ params }: Props) {
    const resolvedParams = await params;
    const productId = resolvedParams.id;

    const { data: product, error } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('id', productId)
        .single();

    if (error || !product) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-kivu-cream font-sans relative flex items-center justify-center py-20 px-4 md:px-8">

            {/* --- ŞIK GERİ DÖN BUTONU (Ekranın sol üstüne sabit) --- */}
            <div className="absolute top-6 left-6 md:top-10 md:left-10 z-50">
                <Link
                    href="/menu"
                    className="flex items-center gap-2 text-kivu font-bold hover:text-kivu-vibrant transition-colors group px-5 py-2 bg-white rounded-full shadow-md border border-kivu-light"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                    </svg>
                    Menüye Dön
                </Link>
            </div>

            {/* --- ANA KART (Ekranı ikiye bölen yapı) --- */}
            <div className="max-w-6xl w-full mx-auto bg-white rounded-[3rem] shadow-2xl border border-kivu-light overflow-hidden flex flex-col md:flex-row mt-10 md:mt-0">

                {/* SOL TARAF: GÖRSEL ALANI */}
                <div className="md:w-1/2 relative bg-kivu flex-shrink-0">
                    {product.image_url ? (
                        <img
                            src={product.image_url}
                            alt={product.name}
                            // Mobilde kare, bilgisayarda sağ tarafın uzunluğuna uyum sağlayan görsel
                            className="w-full h-full object-cover aspect-square md:aspect-auto md:absolute md:inset-0"
                        />
                    ) : (
                        <div className="w-full h-full aspect-square md:aspect-auto md:absolute md:inset-0 flex flex-col items-center justify-center text-white/20">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="font-black text-3xl tracking-widest uppercase opacity-50">Görsel Yok</span>
                        </div>
                    )}

                    {/* İndirim Rozeti (Eğer eski fiyat varsa görselin sağ üstünde çıkar) */}
                    {product.old_price && (
                        <div className="absolute top-6 right-6 bg-red-500 text-white font-black px-4 py-2 rounded-xl shadow-lg uppercase tracking-widest text-sm rotate-3">
                            Fırsat
                        </div>
                    )}
                </div>

                {/* SAĞ TARAF: ÜRÜN BİLGİLERİ */}
                <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">

                    {/* Kategori Etiketi */}
                    <div className="mb-4">
                        <span className="inline-block px-4 py-1.5 bg-kivu-cream text-kivu font-bold tracking-widest text-xs uppercase rounded-full border border-kivu-light">
                            {product.categories?.name}
                        </span>
                    </div>

                    {/* Ürün Adı */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-kivu leading-tight mb-6">
                        {product.name}
                    </h1>

                    {/* Fiyat Alanı */}
                    <div className="flex items-end gap-4 mb-8">
                        <div className="text-5xl md:text-6xl font-black text-kivu-vibrant tracking-tighter">
                            {product.price} <span className="text-3xl">₺</span>
                        </div>
                        {product.old_price && (
                            <div className="text-2xl font-bold text-gray-400 line-through mb-2">
                                {product.old_price} ₺
                            </div>
                        )}
                    </div>

                    {/* İnce Ayırıcı Çizgi */}
                    <div className="w-16 h-1.5 bg-kivu-cream mb-8 rounded-full"></div>

                    {/* Açıklama Metni */}
                    <h3 className="text-sm font-black text-kivu uppercase tracking-widest mb-3">Lezzet Notları</h3>
                    <p className="text-gray-500 text-lg leading-relaxed mb-12 font-medium">
                        {product.description || "Bu ürüne henüz bir açıklama girilmemiş. Ancak Kivu kalitesiyle hazırlandığından emin olabilirsiniz."}
                    </p>

                </div>

            </div>
        </main>
    );
}