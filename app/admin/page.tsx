'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [activeTab, setActiveTab] = useState('menu'); // 'menu' veya 'home'
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    // --- MENÜ STATE'LERİ ---
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [newCatName, setNewCatName] = useState('');

    // Ürün Form State'leri
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [oldPrice, setOldPrice] = useState('');
    const [desc, setDesc] = useState('');
    const [catId, setCatId] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null); // Düzenlenen ürünün eski resmi
    const [editingProductId, setEditingProductId] = useState<string | null>(null); // Hangi ürün düzenleniyor?

    // --- ANA SAYFA STATE'LERİ ---
    const [aboutUs, setAboutUs] = useState<any>({ title: '', content: '', image_url: '' });
    const [aboutImageFile, setAboutImageFile] = useState<File | null>(null);
    const [featuredBeans, setFeaturedBeans] = useState<any[]>([]);

    // Çekirdek Form State'leri
    const [beanName, setBeanName] = useState('');
    const [beanNotes, setBeanNotes] = useState('');
    const [beanDesc, setBeanDesc] = useState('');
    const [editingBeanId, setEditingBeanId] = useState<string | null>(null);

    useEffect(() => {
        if (isAuthenticated) fetchData();
    }, [isAuthenticated]);

    async function fetchData() {
        const { data: catData } = await supabase.from('categories').select('*').order('sort_order');
        const { data: prodData } = await supabase.from('products').select('*, categories(name)').order('created_at', { ascending: false });
        const { data: aboutData } = await supabase.from('about_us').select('*').eq('id', 1).single();
        const { data: beansData } = await supabase.from('featured_beans').select('*').order('created_at');

        if (catData) setCategories(catData);
        if (prodData) setProducts(prodData);
        if (aboutData) setAboutUs(aboutData);
        if (beansData) setFeaturedBeans(beansData);
        setLoading(false);
    }

    function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        if (passwordInput === 'kivu123') setIsAuthenticated(true);
        else { alert("Hatalı şifre!"); setPasswordInput(''); }
    }

    // --- ORTAK FOTOĞRAF YÜKLEME ---
    async function handleFileUpload(file: File) {
        let uploadFile = file;
        if (file.name.toLowerCase().endsWith('.heic')) {
            const heic2any = (await import('heic2any')).default;
            const convertedBlob = await heic2any({ blob: file, toType: "image/jpeg" }) as Blob;
            uploadFile = new File([convertedBlob], file.name.replace(/\.heic$/i, '.jpg'), { type: "image/jpeg" });
        }
        const fileName = `${Math.random()}.${uploadFile.name.split('.').pop()}`;
        const { error: uploadError } = await supabase.storage.from('product-images').upload(fileName, uploadFile);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from('product-images').getPublicUrl(fileName);
        return data.publicUrl;
    }

    // ==========================================
    //         ANA SAYFA FONKSİYONLARI
    // ==========================================
    async function updateAboutUs(e: React.FormEvent) {
        e.preventDefault(); setUploading(true);
        try {
            let finalImageUrl = aboutUs.image_url;
            if (aboutImageFile) finalImageUrl = await handleFileUpload(aboutImageFile);
            await supabase.from('about_us').upsert({ id: 1, title: aboutUs.title, content: aboutUs.content, image_url: finalImageUrl });
            alert("Hakkımızda bölümü güncellendi!"); fetchData();
        } catch (error) { alert("Hata oluştu."); } finally { setUploading(false); }
    }

    async function saveBean(e: React.FormEvent) {
        e.preventDefault();
        if (editingBeanId) {
            await supabase.from('featured_beans').update({ name: beanName, notes: beanNotes, description: beanDesc }).eq('id', editingBeanId);
            alert("Çekirdek güncellendi!");
        } else {
            await supabase.from('featured_beans').insert([{ name: beanName, notes: beanNotes, description: beanDesc }]);
            alert("Yeni çekirdek eklendi!");
        }
        resetBeanForm(); fetchData();
    }

    function editBean(bean: any) {
        setBeanName(bean.name); setBeanNotes(bean.notes); setBeanDesc(bean.description); setEditingBeanId(bean.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function deleteBean(id: string) {
        if (confirm("Silmek istediğine emin misin?")) {
            await supabase.from('featured_beans').delete().eq('id', id);
            if (editingBeanId === id) resetBeanForm();
            fetchData();
        }
    }

    function resetBeanForm() {
        setBeanName(''); setBeanNotes(''); setBeanDesc(''); setEditingBeanId(null);
    }

    // ==========================================
    //           MENÜ FONKSİYONLARI
    // ==========================================
    async function addCategory(e: React.FormEvent) {
        e.preventDefault();
        const nextOrder = categories.length > 0 ? Math.max(...categories.map(c => c.sort_order)) + 1 : 1;
        await supabase.from('categories').insert([{ name: newCatName, sort_order: nextOrder }]);
        setNewCatName(''); fetchData();
    }

    // Ürün Kaydetme (Ekle veya Güncelle)
    async function saveProduct(e: React.FormEvent) {
        e.preventDefault();
        setUploading(true);
        try {
            // Eğer yeni bir fotoğraf seçildiyse onu yükle, seçilmediyse eski fotoğrafı (existingImageUrl) kullan
            let finalImageUrl = existingImageUrl;
            if (imageFile) {
                finalImageUrl = await handleFileUpload(imageFile);
            }

            const productData = {
                name,
                price: parseFloat(price),
                old_price: oldPrice ? parseFloat(oldPrice) : null,
                description: desc,
                category_id: catId,
                image_url: finalImageUrl
            };

            if (editingProductId) {
                // GÜNCELLEME İŞLEMİ
                const { error } = await supabase.from('products').update(productData).eq('id', editingProductId);
                if (error) throw error;
                alert("Ürün başarıyla güncellendi!");
            } else {
                // YENİ EKLEME İŞLEMİ
                const { error } = await supabase.from('products').insert([productData]);
                if (error) throw error;
                alert("Yeni ürün menüye eklendi!");
            }

            resetProductForm();
            fetchData();
        } catch (error) {
            alert("İşlem sırasında bir hata oluştu.");
            console.error(error);
        } finally {
            setUploading(false);
        }
    }

    // Ürün Düzenleme Moduna Geç
    function editProduct(product: any) {
        setName(product.name);
        setPrice(product.price.toString());
        setOldPrice(product.old_price ? product.old_price.toString() : '');
        setDesc(product.description || '');
        setCatId(product.category_id);
        setExistingImageUrl(product.image_url);
        setEditingProductId(product.id);
        setImageFile(null); // Yeni dosya seçimini sıfırla

        // Sayfayı forma doğru kaydır
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Ürün Silme
    async function deleteProduct(id: string) {
        if (confirm("Bu ürünü menüden tamamen kaldırmak istediğinize emin misiniz?")) {
            await supabase.from('products').delete().eq('id', id);
            if (editingProductId === id) resetProductForm();
            fetchData();
        }
    }

    // Ürün Formunu Temizleme (İptal)
    function resetProductForm() {
        setName(''); setPrice(''); setOldPrice(''); setDesc(''); setCatId('');
        setExistingImageUrl(null); setImageFile(null); setEditingProductId(null);
        const fileInput = document.getElementById('productFileInput') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
    }


    // --- GİRİŞ EKRANI ---
    if (!isAuthenticated) return (
        <main className="min-h-screen bg-kivu flex items-center justify-center p-4">
            <form onSubmit={handleLogin} className="bg-white p-10 rounded-3xl text-center max-w-sm w-full shadow-2xl">
                <h1 className="text-3xl font-black text-kivu-vibrant mb-8">KIVU PANEL</h1>
                <input type="password" placeholder="Şifre" className="w-full p-4 bg-gray-100 rounded-xl mb-4 font-bold tracking-widest text-center" value={passwordInput} onChange={e => setPasswordInput(e.target.value)} />
                <button className="w-full py-4 bg-kivu text-white font-black rounded-xl hover:bg-kivu-vibrant transition-all">GİRİŞ YAP</button>
            </form>
        </main>
    );

    return (
        <main className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-kivu pb-20">
            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-8 border-b-4 border-kivu-vibrant pb-4">
                    <h1 className="text-3xl font-black">Kivu Panel</h1>
                    <button onClick={() => setIsAuthenticated(false)} className="px-5 py-2 bg-red-100 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all">Sistemi Kilitle</button>
                </div>

                {/* SEKME (TAB) BUTONLARI */}
                <div className="flex gap-4 mb-8">
                    <button onClick={() => setActiveTab('menu')} className={`px-8 py-4 font-black rounded-2xl transition-all ${activeTab === 'menu' ? 'bg-kivu text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'}`}>MENÜ YÖNETİMİ</button>
                    <button onClick={() => setActiveTab('home')} className={`px-8 py-4 font-black rounded-2xl transition-all ${activeTab === 'home' ? 'bg-kivu text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'}`}>ANA SAYFA YÖNETİMİ</button>
                </div>

                {/* ==========================================
                   ANA SAYFA YÖNETİMİ SEKME İÇERİĞİ
            ========================================== */}
                {activeTab === 'home' && (
                    <div className="space-y-8 animate-fade-in">
                        {/* HAKKIMIZDA */}
                        <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-kivu-light">
                            <h2 className="text-xl font-black mb-6 text-kivu-vibrant uppercase">Hakkımızda Bölümü</h2>
                            <form onSubmit={updateAboutUs} className="flex flex-col gap-4">
                                <input type="text" placeholder="Başlık" className="p-4 bg-kivu-cream rounded-xl font-bold" value={aboutUs.title} onChange={e => setAboutUs({ ...aboutUs, title: e.target.value })} required />
                                <textarea placeholder="Hakkımızda Metni" className="p-4 bg-kivu-cream rounded-xl h-32" value={aboutUs.content} onChange={e => setAboutUs({ ...aboutUs, content: e.target.value })} required />
                                <div className="flex items-center gap-4 bg-kivu-cream p-4 rounded-xl">
                                    {aboutUs.image_url && <img src={aboutUs.image_url} alt="Mevcut" className="w-16 h-16 rounded-lg object-cover border border-gray-300" />}
                                    <input type="file" accept="image/*, .heic" className="font-bold text-sm" onChange={e => setAboutImageFile(e.target.files ? e.target.files[0] : null)} />
                                </div>
                                <button type="submit" className="py-4 bg-kivu text-white font-black rounded-xl hover:bg-kivu-vibrant transition-all">{uploading ? 'GÜNCELLENİYOR...' : 'DEĞİŞİKLİKLERİ KAYDET'}</button>
                            </form>
                        </section>

                        {/* ÇEKİRDEKLER */}
                        <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-kivu-light">
                            <h2 className="text-xl font-black mb-6 text-kivu-vibrant uppercase">Öne Çıkan Çekirdekler</h2>

                            <form onSubmit={saveBean} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 p-6 bg-kivu-cream rounded-2xl border border-kivu-light">
                                <input type="text" placeholder="Çekirdek Adı" className="p-4 bg-white rounded-xl font-bold border border-gray-200" value={beanName} onChange={e => setBeanName(e.target.value)} required />
                                <input type="text" placeholder="Notalar (Örn: Tatlı, Çiçeksi)" className="p-4 bg-white rounded-xl border border-gray-200" value={beanNotes} onChange={e => setBeanNotes(e.target.value)} required />
                                <textarea placeholder="Çekirdek Açıklaması" className="p-4 bg-white rounded-xl border border-gray-200 md:col-span-2 h-24" value={beanDesc} onChange={e => setBeanDesc(e.target.value)} required />
                                <div className="md:col-span-2 flex gap-4">
                                    <button type="submit" className={`flex-1 py-4 font-black rounded-xl transition-all tracking-widest text-white ${editingBeanId ? 'bg-kivu-vibrant hover:bg-orange-600' : 'bg-kivu hover:bg-kivu-vibrant'}`}>
                                        {editingBeanId ? 'GÜNCELLE' : 'YENİ ÇEKİRDEK EKLE'}
                                    </button>
                                    {editingBeanId && (
                                        <button type="button" onClick={resetBeanForm} className="px-8 py-4 bg-gray-200 text-gray-600 font-black rounded-xl hover:bg-gray-300">İPTAL</button>
                                    )}
                                </div>
                            </form>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {featuredBeans.map(bean => (
                                    <div key={bean.id} className={`p-6 rounded-2xl relative border-2 transition-all ${editingBeanId === bean.id ? 'border-kivu-vibrant bg-orange-50' : 'border-kivu-light bg-white'}`}>
                                        <h3 className="font-black text-xl text-kivu mb-1">{bean.name}</h3>
                                        <p className="text-xs font-bold text-kivu-vibrant mb-3 uppercase">{bean.notes}</p>
                                        <p className="text-sm text-gray-500 line-clamp-3 mb-6">{bean.description}</p>
                                        <div className="flex gap-2 mt-auto">
                                            <button onClick={() => editBean(bean)} className="flex-1 py-2 bg-kivu-cream text-kivu font-bold rounded-lg hover:bg-kivu hover:text-white border border-kivu-light text-sm">Düzenle</button>
                                            <button onClick={() => deleteBean(bean.id)} className="flex-1 py-2 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white border border-red-100 text-sm">Sil</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {/* ==========================================
                    MENÜ YÖNETİMİ SEKME İÇERİĞİ
            ========================================== */}
                {activeTab === 'menu' && (
                    <div className="space-y-8 animate-fade-in">

                        {/* Kategori Yönetimi */}
                        <section className="bg-white p-6 rounded-[2rem] shadow-sm border border-kivu-light flex flex-col md:flex-row gap-4 justify-between items-center">
                            <div><h2 className="text-lg font-black text-kivu-vibrant uppercase">Kategori Yönetimi</h2></div>
                            <form onSubmit={addCategory} className="flex w-full md:w-auto gap-2">
                                <input type="text" placeholder="Yeni Kategori Adı" className="p-3 bg-kivu-cream rounded-xl font-bold flex-1" value={newCatName} onChange={e => setNewCatName(e.target.value)} required />
                                <button type="submit" className="px-6 py-3 bg-kivu text-white font-black rounded-xl hover:bg-kivu-vibrant transition-all">EKLE</button>
                            </form>
                        </section>

                        {/* Ürün Ekleme / Güncelleme Formu */}
                        <section className={`bg-white p-8 rounded-[2rem] shadow-sm border-2 transition-all relative ${editingProductId ? 'border-kivu-vibrant bg-orange-50/30' : 'border-kivu-light'}`}>
                            {uploading && (
                                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-[2rem]">
                                    <div className="w-10 h-10 border-4 border-kivu-vibrant border-t-transparent rounded-full animate-spin mb-4"></div>
                                    <p className="font-bold uppercase tracking-widest text-kivu">İşleniyor...</p>
                                </div>
                            )}

                            <h2 className="text-xl font-black mb-6 text-kivu-vibrant uppercase">
                                {editingProductId ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
                            </h2>

                            <form onSubmit={saveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Ürün Adı" className="p-4 bg-white border border-gray-200 rounded-xl font-bold" value={name} onChange={e => setName(e.target.value)} required />
                                <select className="p-4 bg-white border border-gray-200 rounded-xl font-bold" value={catId} onChange={e => setCatId(e.target.value)} required>
                                    <option value="">Kategori Seç...</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>

                                <div className="flex gap-4">
                                    <input type="number" step="0.01" placeholder="Fiyat (₺)" className="w-full p-4 bg-white border border-gray-200 rounded-xl font-black text-kivu-vibrant" value={price} onChange={e => setPrice(e.target.value)} required />
                                    <input type="number" step="0.01" placeholder="Eski Fiyat (Opsiyonel)" className="w-full p-4 bg-white border border-gray-200 rounded-xl text-gray-400" value={oldPrice} onChange={e => setOldPrice(e.target.value)} />
                                </div>

                                {/* Fotoğraf Alanı: Varsa eskisini göster */}
                                <div className="flex items-center gap-4 bg-white border border-gray-200 p-2 rounded-xl">
                                    {existingImageUrl && (
                                        <img src={existingImageUrl} alt="Mevcut" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                                    )}
                                    <input id="productFileInput" type="file" accept="image/*, .heic" className="font-bold text-xs" onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} />
                                </div>

                                <textarea placeholder="Açıklama" className="p-4 bg-white border border-gray-200 rounded-xl md:col-span-2 h-24" value={desc} onChange={e => setDesc(e.target.value)} />

                                <div className="md:col-span-2 flex gap-4 mt-2">
                                    <button type="submit" className={`flex-1 py-4 font-black rounded-xl transition-all tracking-widest text-white ${editingProductId ? 'bg-kivu-vibrant hover:bg-orange-600' : 'bg-kivu hover:bg-kivu-vibrant'}`}>
                                        {editingProductId ? 'DEĞİŞİKLİKLERİ GÜNCELLE' : 'ÜRÜNÜ SİSTEME İŞLE'}
                                    </button>
                                    {editingProductId && (
                                        <button type="button" onClick={resetProductForm} className="px-8 py-4 bg-gray-200 text-gray-600 font-black rounded-xl hover:bg-gray-300 transition-all">
                                            İPTAL
                                        </button>
                                    )}
                                </div>
                            </form>
                        </section>

                        {/* Ürün Listesi */}
                        <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-kivu-light overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b-2 border-kivu-cream text-gray-400 uppercase text-xs tracking-widest">
                                        <th className="pb-4 px-2">Görsel</th>
                                        <th>Ürün</th>
                                        <th>Kategori</th>
                                        <th>Fiyat</th>
                                        <th className="text-right">İşlem</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(p => (
                                        <tr key={p.id} className={`border-b border-kivu-cream transition-all ${editingProductId === p.id ? 'bg-orange-50' : 'hover:bg-kivu-cream/50'}`}>
                                            <td className="py-3 px-2">
                                                {p.image_url ? (
                                                    <img src={p.image_url} alt="Ürün" className="w-12 h-12 object-cover rounded-lg border border-gray-200" />
                                                ) : (
                                                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-[10px] text-gray-400">Yok</div>
                                                )}
                                            </td>
                                            <td className="font-bold">{p.name}</td>
                                            <td className="text-sm">{p.categories?.name}</td>
                                            <td className="font-black text-kivu-vibrant">
                                                {p.old_price && <span className="line-through text-gray-400 text-xs mr-2">{p.old_price}₺</span>}
                                                {p.price} ₺
                                            </td>
                                            <td className="text-right">
                                                <div className="flex gap-2 justify-end">
                                                    <button onClick={() => editProduct(p)} className="px-4 py-2 bg-kivu-cream text-kivu border border-kivu-light rounded-lg font-bold hover:bg-kivu hover:text-white transition-all text-xs">Düzenle</button>
                                                    <button onClick={() => deleteProduct(p.id)} className="px-4 py-2 bg-red-50 text-red-500 border border-red-100 rounded-lg font-bold hover:bg-red-500 hover:text-white transition-all text-xs">Sil</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>
                    </div>
                )}
            </div>
        </main>
    );
}