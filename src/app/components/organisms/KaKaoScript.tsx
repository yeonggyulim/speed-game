"use client";

import Script from "next/script";

const KAKAO_JS_KEY =
    process.env.NEXT_PUBLIC_KAKAO_JS_KEY ?? "1bfed5c9dc16bcda82a047fb971f6062";

function initKakao() {
    const kakao = window.Kakao;
    if (!kakao) return;

    try {
        // 이미 초기화된 경우 다시 init 하면 SDK 가 에러를 던지므로 먼저 확인합니다.
        if (typeof kakao.isInitialized === "function" && kakao.isInitialized()) return;
        kakao.init(KAKAO_JS_KEY);
        console.info("[Kakao] SDK 초기화 완료");
    } catch (error) {
        console.error("[Kakao] SDK 초기화 실패", error);
    }
}

function KaKaoScript() {
    return (
        <Script
            id="kakao-sdk"
            src="https://developers.kakao.com/sdk/js/kakao.js"
            strategy="afterInteractive"
            onLoad={initKakao}
            onReady={initKakao}
        />
    );
}

export default KaKaoScript;
