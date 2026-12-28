import { InboxIcon } from "lucide-react";
import type { Metadata } from "next";

import { Container } from "@/components/common/container";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { Section } from "@/components/common/section";
import { ConfirmDemo } from "@/components/demo/confirm-demo";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata: Metadata = {
  title: "대시보드",
};

// 화면 구성을 보여 주기 위한 예시 값입니다. 실제 데이터로 바꾸세요.
const stats = [
  { label: "이번 주 학습", value: "3시간 20분", progress: 67 },
  { label: "완료한 과제", value: "12개", progress: 80 },
  { label: "연속 학습", value: "5일", progress: 50 },
];

const activities = [
  { id: "a1", title: "기초 회화 1과", status: "완료", date: "12월 26일" },
  { id: "a2", title: "단어 퀴즈 A", status: "완료", date: "12월 27일" },
  { id: "a3", title: "듣기 연습 3", status: "진행 중", date: "12월 28일" },
];

export default function DashboardPage() {
  return (
    <Container size="lg" className="flex flex-col gap-10">
      <PageHeader
        title="대시보드"
        description="앱 화면 레이아웃 예제입니다. 아래 숫자는 모두 예시 값입니다."
        actions={<ConfirmDemo />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {stat.value}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={stat.progress} aria-label={stat.label} />
            </CardContent>
          </Card>
        ))}
      </div>

      <Section title="최근 활동" description="표(Table) 컴포넌트 예제">
        <div className="rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>항목</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="text-right">날짜</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell className="font-medium">
                    {activity.title}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        activity.status === "완료" ? "secondary" : "outline"
                      }
                    >
                      {activity.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {activity.date}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>

      <Section title="알림" description="빈 화면(EmptyState) 예제">
        <EmptyState
          icon={InboxIcon}
          title="새 알림이 없습니다"
          description="데이터가 없을 때는 이렇게 다음 행동을 안내합니다."
        />
      </Section>
    </Container>
  );
}
