import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

/** 소개용 화면의 틀: 상단 헤더 + 본문 + 푸터. */
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
