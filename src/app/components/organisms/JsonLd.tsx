interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * 구조화 데이터(JSON-LD)를 <script> 태그로 출력합니다.
 * 서버 컴포넌트에서만 사용합니다.
 */
const JsonLd: React.FC<JsonLdProps> = ({ data }) => {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
};

export default JsonLd;
