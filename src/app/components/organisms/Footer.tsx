import Link from "next/link";
import Text from "@atoms/Text";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white text-center">
      <div className="border-t border-gray-700 py-4 space-y-1">
        <Text className="text-sm">
          <Link
            href="/privacy"
            className="text-gray-300 underline underline-offset-2 hover:text-white transition-colors"
          >
            개인정보처리방침
          </Link>
        </Text>
        <Text className="text-sm">&copy; Speed Game. All Rights Reserved</Text>
      </div>
    </footer>
  );
};

export default Footer;
