import { NotFoundState } from "@/components/common/not-found-state";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

/** 어떤 그룹에도 속하지 않는 주소의 404 화면. 길을 잃지 않도록 헤더와 푸터를 함께 보여 줍니다. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <NotFoundState />
      </main>
      <Footer />
    </>
  );
}
