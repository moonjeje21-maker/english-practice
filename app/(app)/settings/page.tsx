import type { Metadata } from "next";

import { Container } from "@/components/common/container";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent } from "@/components/ui/card";

import { SettingsForm } from "./settings-form";

export const metadata: Metadata = {
  title: "설정",
};

export default function SettingsPage() {
  return (
    <Container size="sm" className="flex flex-col gap-8">
      <PageHeader
        title="설정"
        description="입력 요소(Field, Input, Switch) 배치 예제입니다."
      />
      <Card>
        <CardContent>
          <SettingsForm />
        </CardContent>
      </Card>
    </Container>
  );
}
