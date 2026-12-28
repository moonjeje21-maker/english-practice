"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";

export function SettingsForm() {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        // TODO: 서버 액션으로 저장하세요.
        toast.add({
          type: "info",
          title: "저장 기능은 아직 연결되지 않았습니다",
          description: "화면 구성만 보여 주는 예제입니다.",
        });
      }}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="nickname">닉네임</FieldLabel>
          <Input id="nickname" name="nickname" autoComplete="nickname" />
          <FieldDescription>
            다른 사용자에게 보이는 이름입니다.
          </FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="reminder">학습 알림</FieldLabel>
            <FieldDescription>매일 정해진 시간에 알려 줍니다.</FieldDescription>
          </FieldContent>
          <Switch id="reminder" name="reminder" defaultChecked />
        </Field>
        <Button type="submit" className="self-start">
          저장
        </Button>
      </FieldGroup>
    </form>
  );
}
