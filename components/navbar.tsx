"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/careergps", label: "CareerGPS" },
    { href: "/businessgps", label: "BusinessGPS" },
    { href: "/career-circle", label: "Career Circle" },
    { href: "/about", label: "About Us" },
  ];

  return (
    <header className="w-full bg-white">
      <div className="flex h-24 items-center justify-between text-gray-700">
        <Link href="/" className="flex items-center">
          <Image
            src="/svg/careerlink.svg"
            alt="CareerLink Logo"
            width={130}
            height={32}
            className="h-12 w-auto"
          />
        </Link>

        <nav className="hidden items-center space-x-5 text-lg md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors duration-200 hover:text-pink-600${
                pathname === link.href ? " text-pink-600 font-medium" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger asChild className="md:hidden hover:cursor-pointer">
            <Menu className="h-5 w-5 text-gray-700" />
          </SheetTrigger>
          <SheetContent side="right" className="w-80 p-0">
            <div className="border-b p-4">
              <Image
                src="/svg/careerlink.svg"
                alt="CareerLink Logo"
                width={130}
                height={32}
                className="h-8 w-auto"
              />
            </div>
            <nav className="flex flex-col p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center rounded-lg px-4 py-3 text-lg transition-all duration-200
            ${
              pathname === link.href
                ? "bg-pink-50 text-pink-600 font-medium"
                : "text-gray-700 hover:bg-gray-50 hover:text-pink-600"
            }
          `}
                >
                  {link.label}
                  {pathname === link.href && (
                    <div className="ml-auto">
                      <div className="h-2 w-2 rounded-full bg-pink-600" />
                    </div>
                  )}
                </Link>
              ))}
            </nav>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm text-gray-600">
                  Need help? Contact our support team
                </p>
                <Button
                  className="mt-2 w-full bg-pink-600 hover:bg-pink-700 text-white"
                  variant="default"
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
