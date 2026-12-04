export {};

type KakaoLink = {
  mobileWebUrl?: string;
  webUrl?: string;
  androidExecutionParams?: string;
  iosExecutionParams?: string;
};

type KakaoScrapOptions = {
  requestUrl: string;
  templateId?: number;
  templateArgs?: Record<string, string>;
};

type KakaoFeedOptions = {
  objectType: "feed";
  content: {
    title: string;
    description?: string;
    imageUrl?: string;
    imageWidth?: number;
    imageHeight?: number;
    link: KakaoLink;
  };
  buttons?: { title: string; link: KakaoLink }[];
  buttonTitle?: string;
};

type KakaoShareModule = {
  sendScrap: (options: KakaoScrapOptions) => Promise<unknown> | void;
  sendDefault: (options: KakaoFeedOptions | Record<string, unknown>) => Promise<unknown> | void;
};

type KakaoSDK = {
  init: (javascriptKey: string) => void;
  isInitialized: () => boolean;
  cleanup?: () => void;
  Share?: KakaoShareModule;
  Link?: unknown;
};

declare global {
  interface Window {
    Kakao?: KakaoSDK;
  }
}
