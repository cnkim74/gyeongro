// AI 호출 실패 메시지 해석 — 화면·서버 공용 (서버 전용 import 없음)

/** AI 호출 실패 메시지 → 운영자가 알아볼 수 있는 원인·해결 안내 (없으면 null) */
export function aiErrorHint(message: string): string | null {
  const m = message.toLowerCase();
  if (/credit balance|billing|insufficient.*(credit|fund)|purchase credits/.test(m))
    return "Anthropic(Claude) 크레딧이 바닥났어요. console.anthropic.com → Billing 에서 크레딧을 충전하면 다음 예약 시간부터 다시 써요.";
  if (/invalid x-api-key|authentication|401|api key/.test(m))
    return "Anthropic API 키가 맞지 않거나 만료됐어요. Vercel 환경변수 ANTHROPIC_API_KEY 를 확인해 주세요.";
  if (/spend limit|usage limit|monthly limit/.test(m))
    return "Anthropic 콘솔에 설정한 월 사용 한도에 도달했어요. console.anthropic.com → Limits 에서 한도를 올려 주세요.";
  if (/rate.?limit|429/.test(m)) return "짧은 시간에 요청이 몰려 잠시 막혔어요. 보통 다음 예약 시간에 저절로 풀려요.";
  if (/overloaded|529|503|timeout|timed out|econnreset/.test(m)) return "AI 서버가 일시적으로 바빴어요. 다음 예약 시간에 다시 시도해요.";
  return null;
}
