import "./globals.css";
import StoreProvider from '@/store/StoreProvider'


export const metadata = {
  title: "Food Ordering Website login",
  description: "A food ordering website developed with next js.",
};

export default function SimpleLayout({ children }) {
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
