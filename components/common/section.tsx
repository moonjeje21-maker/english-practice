import { cn } from "@/lib/utils";

type SectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** 제목 오른쪽에 놓는 링크나 버튼 */
  action?: React.ReactNode;
};

/** 페이지 안의 한 구역. 제목(h2)과 내용 사이 간격을 통일합니다. */
export function Section({
  title,
  description,
  action,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      {title ? (
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              {title}
            </h2>
            {description ? (
              <p className="text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}
