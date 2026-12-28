import { cn } from "@/lib/utils";

const sizes = {
  /** 글 본문처럼 읽기 위주의 좁은 폭 */
  sm: "max-w-2xl",
  /** 기본 폭 */
  default: "max-w-5xl",
  /** 대시보드처럼 넓은 화면 */
  lg: "max-w-7xl",
  full: "max-w-none",
} as const;

type ContainerProps = React.ComponentProps<"div"> & {
  size?: keyof typeof sizes;
};

/** 가로 폭과 좌우 여백을 통일하는 래퍼. 페이지에서 max-w-*를 직접 쓰지 않습니다. */
export function Container({
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full px-4", sizes[size], className)}
      {...props}
    />
  );
}
