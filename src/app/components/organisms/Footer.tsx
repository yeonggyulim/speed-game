import Link from "next/link";
import Text from "@atoms/Text";

const FOOTER_LINKS = [
  { href: "/about", label: "사이트 소개" },
  { href: "/guides", label: "게임 가이드" },
  { href: "/faq", label: "FAQ" },
  { href: "/terms", label: "이용약관" },
  { href: "/privacy", label: "개인정보처리방침" },
  { href: "/contact", label: "문의하기" },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white text-center">
      <div className="border-t border-gray-700 py-5 space-y-2 px-4">
        <nav aria-label="푸터 메뉴">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-gray-300 underline underline-offset-2 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Text className="text-sm text-gray-400">
          &copy; 2026 Speed Game. All Rights Reserved.
        </Text>
      </div>
    </footer>
  );
};

export default Footer;
