export type ShareOutcome = "kakao" | "share" | "copied" | "cancelled" | "failed";

export interface ShareOptions {
  title: string;
  text: string;
  url: string;
  /** OG 이미지가 없을 때 기본 템플릿에 사용할 이미지 경로 */
  imageUrl?: string;
}

type KakaoSendState = "sent" | "error";

const DEFAULT_SHARE_IMAGE = "/og-number-touch.jpg";

function getKakao() {
  if (typeof window === "undefined") return undefined;
  const kakao = window.Kakao;
  if (!kakao?.Share) return undefined;
  try {
    // isInitialized() 가 false 면 카카오 API 호출이 실패하므로 네이티브 공유로 넘깁니다.
    if (typeof kakao.isInitialized === "function" && !kakao.isInitialized()) return undefined;
  } catch {
    return undefined;
  }
  return kakao;
}

function toAbsoluteUrl(path: string) {
  if (typeof window === "undefined") return path;
  try {
    return new URL(path, window.location.origin).toString();
  } catch {
    return path;
  }
}

function legacyCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

/**
 * 카카오톡 공유를 시작합니다.
 * 사용자 클릭(제스처) 안에서 동기적으로 호출되어야 팝업이 차단되지 않으므로,
 * 이 함수 자체는 프라미스만 돌려주고 실제 대기는 호출부에서 합니다.
 *
 * 1) sendScrap: 공유할 페이지의 OG 태그로 카드를 만듭니다.
 * 2) 실패하면 sendDefault(feed): 제목·설명·이미지를 직접 지정해 다시 시도합니다.
 */
function startKakaoShare({ title, text, url, imageUrl }: ShareOptions) {
  const kakao = getKakao();
  if (!kakao?.Share) return undefined;

  const share = kakao.Share;
  const link = { mobileWebUrl: url, webUrl: url };

  return (async (): Promise<KakaoSendState> => {
    try {
      await share.sendScrap({ requestUrl: url });
      return "sent";
    } catch (scrapError) {
      console.warn("[share] 카카오 스크랩 공유 실패, 기본 템플릿으로 재시도", scrapError);
    }

    try {
      await share.sendDefault({
        objectType: "feed",
        content: {
          title,
          description: text,
          imageUrl: toAbsoluteUrl(imageUrl ?? DEFAULT_SHARE_IMAGE),
          imageWidth: 800,
          imageHeight: 800,
          link,
        },
        buttons: [{ title: "결과 보기", link }],
      });
      return "sent";
    } catch (defaultError) {
      console.error("[share] 카카오톡 공유 실패", defaultError);
      return "error";
    }
  })();
}

/**
 * 카카오톡 공유 → OS 공유 시트 → 링크 복사 순서로 시도합니다.
 */
export async function shareResult(options: ShareOptions): Promise<ShareOutcome> {
  const kakaoPromise = startKakaoShare(options);
  if (kakaoPromise) {
    const state = await kakaoPromise;
    if (state === "sent") return "kakao";
  }

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title: options.title, text: options.text, url: options.url });
      return "share";
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return "cancelled";
      console.warn("[share] OS 공유 시트를 열지 못했습니다", error);
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(options.url);
      return "copied";
    } catch (error) {
      console.warn("[share] 클립보드 복사 실패", error);
    }
  }

  try {
    legacyCopy(options.url);
    return "copied";
  } catch {
    return "failed";
  }
}

export function shareOutcomeMessage(outcome: ShareOutcome): string {
  switch (outcome) {
    case "kakao":
      return "카카오톡 공유 창을 열었어요.";
    case "share":
      return "공유 창을 열었어요.";
    case "copied":
      return "결과 링크를 복사했어요. 붙여넣기로 공유해 보세요.";
    case "cancelled":
      return "공유를 취소했어요.";
    default:
      return "공유를 열지 못했어요. 주소창의 링크를 복사해 주세요.";
  }
}
