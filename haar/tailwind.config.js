/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                gothic: ['"Gothic A1"', 'sans-serif'],
                pirata: ['"Pirata One"', 'cursive'],
            },
            colors: {
                silver: '#C0C0C0',
            }
        },
    },
    plugins: [],
}
