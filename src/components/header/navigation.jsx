
import Link from "next/link";
import {usePathname} from "next/navigation";

export default function Navigation() {

    const path = usePathname();

    return (
        <nav id="menuContainer" className="hidden md:flex">
            <ul className="flex items-center gap-6">
                <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                    <Link href="/" className={`cursor-pointer ${path === '/' ? 'font-bold' : 'font-normal'}`}>صفحه اصلی</Link></li>
                <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                    <Link href="/restaurants" className={`cursor-pointer ${path === '/restaurants' ? 'font-bold' : 'font-normal'}`}>رستوران‌ها</Link></li>
                <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                    <Link href="/loginRegister" className={`cursor-pointer ${path === '/loginRegister' ? 'font-bold' : 'font-normal'}`}>ثبت نام</Link></li>
                <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                    <Link href="/aboutUs" className={`cursor-pointer ${path === '/aboutUs' ? 'font-bold' : 'font-normal'}`}>درباره ما</Link></li>
                <li className="text-text-6 font-medium hover:text-primary-hover hover:font-bold text-sm">
                    <Link href="/contactUs" className={`cursor-pointer ${path === '/contactUs' ? 'font-bold' : 'font-normal'}`}>تماس با ما</Link></li>
            </ul>
        </nav>
    )
}