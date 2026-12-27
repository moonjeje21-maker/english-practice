"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function ToastDemo() {
  return (
    <Button
      variant="outline"
      size="lg"
      onClick={() =>
        toast.add({
          type: "success",
          title: "알림이 동작합니다",
          description: "어디서든 toast.add()로 알림을 띄울 수 있습니다.",
        })
      }
    >
      알림 띄워 보기
    </Button>
  );
}
