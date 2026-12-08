import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "33 %",
	description: "33 % Fashion",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body className={`${inter.className} bg-[#F3F2E7]`}>{children}</body>
		</html>
	);
}
