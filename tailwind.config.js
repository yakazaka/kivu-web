/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                kivu: {
                    DEFAULT: "#061a13", // Asil Koyu Yeşil (Artık yazılar ve butonlar için)
                    cream: "#fdfbf7",   // Ferah Krem (Ana arka plan)
                    vibrant: "#e65c00", // Cıvıl cıvıl Turuncu (Vurgular için)
                    light: "#e8edea",   // Çok açık gri (Çerçeveler için)
                }
            },
        },
    },
    plugins: [],
}