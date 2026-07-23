import "./globals.css";
import { Toaster } from "react-hot-toast";
import AnimationProvider from "@/components/AnimationProvider";

export const metadata = {
  title: "JMEduSphere",
  description: "AI Learning Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <AnimationProvider>
          {children}
        </AnimationProvider>

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: {
              background: "#ffffff",
              color: "#111827",
              borderRadius: "14px",
              padding: "16px",
              fontSize: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            },
            success: {
              iconTheme: {
                primary: "#16a34a",
                secondary: "#ffffff",
              },
            },
            error: {
              iconTheme: {
                primary: "#dc2626",
                secondary: "#ffffff",
              },
            },
          }}
        />

      </body>
    </html>
  );
}