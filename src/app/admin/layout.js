import "./globals.css";
import StoreProvider from '@/store/StoreProvider'

export const metadata = {
  title: "Food ordering Admin",
  description: "Admin panel of food ordering website",
};

export default function AdminLayout({ children }) {
  return (
    <html lang="fa">
      <body
        className="dark bg-background-1 text-text-6"
      >
          <StoreProvider>
            {children}
          </StoreProvider>
      </body>
    </html>
  );
}
