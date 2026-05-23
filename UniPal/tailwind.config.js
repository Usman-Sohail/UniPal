/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        '128': '32rem', // Example: 128 represents 32rem (512px)
        '144': '40rem', // Example: 144 represents 36rem (576px)
        // Add more values as needed
      },
    },
  },
  plugins: [],

};



