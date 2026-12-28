"use server";

import { loginSchema } from "@/lib/validations/auth";

export type LoginResult = { ok: boolean; message: string };

/**
 * 로그인 서버 액션 예제.
 * 서버 액션은 화면을 거치지 않고도 호출할 수 있으므로, 입력값을 서버에서 다시 검증합니다.
 */
export async function login(values: unknown): Promise<LoginResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return { ok: false, message: "입력값을 다시 확인해 주세요." };
  }

  // TODO: 인증 서비스를 연결하고, 성공하면 세션을 만든 뒤 redirect("/dashboard") 하세요.
  return {
    ok: false,
    message:
      "입력값 검증은 통과했지만, 인증 서비스가 아직 연결되지 않았습니다.",
  };
}
