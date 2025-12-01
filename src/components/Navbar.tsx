import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const NAV_ITEMS: { label: string; href: string }[] = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About Us', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
]

const Navbar: React.FC = () => {
    return (
        <header className="w-full bg-white">
            {/* Thin top black line */}
            <div className="h-[2px] bg-black w-full" />

            <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">
                {/* Left: logo + small branding */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center">
                        <Image src="/logo.png" alt="logo" width={60} height={40} />
                    </div>
                    <div className="hidden sm:block leading-tight">
                        <div className="text-sm font-bold text-slate-900">HEALTH DESK</div>
                        <div className="text-xs text-slate-500 -mt-0.5">Clinic</div>
                    </div>
                </div>

                {/* Center: nav links (centered) */}
                <nav className="flex-1">
                    <ul className="flex justify-center items-center gap-8 text-sm text-slate-800">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.label}>
                                <Link href={item.href} className="hover:text-blue-600">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Right: small cart icon */}
                <div className="flex items-center gap-4">
                    <button aria-label="cart" className="p-2 rounded-md hover:bg-slate-100">
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="text-sky-600"
                        >
                            <path
                                d="M3 3h2l1 5h13l2-5H7"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M16 17a2 2 0 11-4 0 2 2 0 014 0zM8 17a2 2 0 11-4 0 2 2 0 014 0z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Navbar