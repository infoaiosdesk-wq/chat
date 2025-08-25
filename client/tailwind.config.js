/** @type {import('tailwindcss').Config} */
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#25d366",
        primary_hover: "#1c1e21;",
        secondary: "#128c7e",
        Deep_Sea_Green: "#075e54",
        background_button_hover: "#1DAA61",
        background_card_hover: "rgba(194, 189, 184, .15)",
        background_chat_card1 : "#D9FDD3",
        background_chat_card2: "#ffffff",
        backgroundLight1: "#F2F0EF", // 50
        backgroundLight2: "#ffffff", // 100
        // backgroundLight3: "#e6ebf5",
        // bg-gray-100
        // #F7F5F3
        

        text_light_primary: "#FFFFFF",
        text_light_secondary: "#F2F3F4",
        text_dark_primary: "#1c1e21",
        text_dark_secondary: "#1c1e21 ",
        backgroundDark1: "#101F26",
        backgroundDark2: "#303841",
        backgroundDark3: "#262e35",
      },

      screens: {
        sm: { max: "640px" },
        md: { max: "768px" },
        lg: { max: "1024px" },
        xl: { max: "1280px" },
      },

      fontFamily: {
        poppins: ["var(--font-poppins)", ...fontFamily.sans],
        helvetica: ['Helvetica', 'sans-serif'],
        helveticaLight: ['HelveticaLight', 'sans-serif'],
        Roboto: ["Roboto", 'sans-serif'],
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
