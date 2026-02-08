/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                // El nombre 'rocker' es arbitrario, puedes poner el que quieras
                rocker: ['"New Rocker"', 'system-ui', 'cursive'],
                cinzel: ['"Cinzel"', 'serif'],
            },
        },
    },
    plugins: [],
}