"use client";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function ConfirmDemo() {
  return (
    <ConfirmDialog
      trigger={<Button variant="outline">확인 팝업 열어 보기</Button>}
      title="항목을 삭제할까요?"
      description="예제이므로 실제로 삭제되는 것은 없습니다."
      confirmLabel="삭제"
      destructive
      onConfirm={() => {
        toast.add({ type: "success", title: "삭제했습니다 (예제)" });
      }}
    />
  );
}
