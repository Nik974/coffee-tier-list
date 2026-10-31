import Navbar from "./components/navbar";
import { instrumentSerif } from '@/app/ui/fonts';
import './globals.css';

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className={`${instrumentSerif.className} bg-black text-white pt-12`}>
        <Navbar />
        <main>{children}</main>
        </body>
        </html>
    );
}
