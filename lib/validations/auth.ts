import { z } from "zod";

/** 로그인 입력 규칙. 화면(폼)과 서버(액션)가 같은 규칙을 씁니다. */
export const loginSchema = z.object({
  email: z.email({ error: "이메일 형식이 올바르지 않습니다." }),
  password: z
    .string()
    .min(8, { error: "비밀번호는 8자 이상이어야 합니다." })
    .max(72, { error: "비밀번호는 72자 이하여야 합니다." }),
});

export type LoginValues = z.infer<typeof loginSchema>;
