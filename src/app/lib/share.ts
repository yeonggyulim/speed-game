export type ShareOutcome = "kakao" | "share" | "copied" | "cancelled" | "failed";

interface KakaoLike {
  Share?: { sendScrap?: (options: { requestUrl: string }) => void };
}

interface ShareOptions {
  title: string;
  text: string;
  url: string;
}

/**
 * 카카오 SDK → OS 공유 시트 → 링크 복사 순서로 시도합니다.
 */
export async function shareResult({ title, text, url }: ShareOptions): Promise<ShareOutcome> {
  const kakao = (window as Window & { Kakao?: KakaoLike }).Kakao;
  if (kakao?.Share?.sendScrap) {
    try {
      kakao.Share.sendScrap({ requestUrl: url });
      return "kakao";
    } catch {
      // SDK 초기화 전이거나 막힌 경우 다음 방법으로 넘어갑니다.
    }
  }

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title, text, url });
      return "share";
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return "cancelled";
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(url);
      return "copied";
    } catch {
      // 권한이 없으면 실패로 알립니다.
    }
  }

  return "failed";
}
