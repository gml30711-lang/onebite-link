import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "한입 링크의 개인정보 처리방침 안내 페이지입니다.",
};

const SERVICE_NAME = "한입 링크";
const OPERATOR_NAME = "조희주";
const CONTACT_EMAIL = "hm_kds2514@naver.com";
/** 내용을 바꿀 때만 고침 */
const EFFECTIVE_DATE = "2026-12-21";

type Section = {
  title: string;
  paragraphs?: string[];
  items?: string[];
  table?: { head: string[]; rows: string[][] };
};

const SECTIONS: Section[] = [
  {
    title: "개인정보의 처리 목적",
    paragraphs: [`${SERVICE_NAME}는 다음 목적으로만 개인정보를 처리합니다.`],
    items: [
      "회원 가입 및 관리: 본인 식별과 인증, 로그인 상태 유지, 비밀번호 재설정, 부정 이용 방지",
      "서비스 제공: 링크와 폴더의 저장, 조회, 수정, 삭제",
      "고충 처리: 문의 확인과 처리 결과 안내",
    ],
  },
  {
    title: "처리하는 개인정보의 항목",
    paragraphs: ["개인정보 보호법 제15조 제1항 제4호(계약의 이행)에 따라 다음 항목을 처리합니다."],
    table: {
      head: ["구분", "항목"],
      rows: [
        ["이메일 회원가입", "이메일 주소, 비밀번호(단방향 암호화하여 저장)"],
        ["카카오 로그인", "이메일 주소, 닉네임, 프로필 사진"],
        ["서비스 이용 중 입력", "링크 주소, 제목, 설명, 썸네일 주소, 폴더 이름"],
        ["자동 수집", "IP 주소, 쿠키, 접속 기록, 브라우저 정보"],
      ],
    },
  },
  {
    title: "개인정보의 처리 및 보유 기간",
    paragraphs: [
      "개인정보는 회원 탈퇴 시까지 보유합니다. 다만 법령에 따라 보존해야 하는 정보는 해당 기간 동안 보관합니다.",
    ],
  },
  {
    title: "개인정보의 파기 절차 및 방법",
    items: [
      "파기 절차: 회원이 탈퇴를 요청하거나 보유 기간이 끝나면 지체 없이 파기합니다. 탈퇴하면 저장한 링크와 폴더도 함께 삭제합니다.",
      "파기 방법: 전자 파일은 복구할 수 없는 방법으로 삭제합니다.",
    ],
  },
  {
    title: "개인정보의 제3자 제공",
    paragraphs: [
      "개인정보를 제3자에게 제공하지 않습니다. 다만 이용자가 동의했거나 법령에 근거가 있는 경우는 예외로 합니다.",
    ],
  },
  {
    title: "개인정보 처리업무의 위탁",
    table: {
      head: ["수탁업체", "위탁 업무", "보유 기간"],
      rows: [
        [
          "Supabase Inc.",
          "회원 인증, 데이터베이스 운영, 인증 메일 발송",
          "회원 탈퇴 또는 위탁 계약 종료 시까지",
        ],
      ],
    },
  },
  {
    title: "개인정보의 국외 이전",
    paragraphs: [
      "서비스 제공에 필요한 개인정보를 다음과 같이 국외에 위탁하여 보관합니다(개인정보 보호법 제28조의8 제1항 제3호).",
    ],
    table: {
      head: ["구분", "내용"],
      rows: [
        ["이전받는 자", "Supabase Inc. (문의: https://supabase.com/privacy)"],
        ["이전 국가", "일본 (도쿄 리전)"],
        ["이전 항목", "2항에 기재한 항목"],
        ["이전 시기와 방법", "서비스 이용 시 암호화된 통신(HTTPS)으로 전송"],
        ["이용 목적", "회원 인증, 데이터 저장, 인증 메일 발송"],
        ["보유 기간", "회원 탈퇴 또는 위탁 계약 종료 시까지"],
        [
          "거부 방법과 불이익",
          "아래 연락처로 거부를 요청할 수 있으며, 거부하면 서비스를 이용할 수 없습니다.",
        ],
      ],
    },
  },
  {
    title: "정보주체의 권리와 행사 방법",
    paragraphs: [
      `이용자는 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지, 동의 철회, 회원 탈퇴를 ${CONTACT_EMAIL}로 요청할 수 있으며, 지체 없이 조치합니다. 저장한 링크와 폴더는 서비스에서 직접 수정하고 삭제할 수 있습니다.`,
    ],
  },
  {
    title: "개인정보의 안전성 확보 조치",
    items: [
      "비밀번호 단방향 암호화 저장",
      "HTTPS 통신 암호화",
      "행 수준 보안(RLS)을 적용해 본인의 링크와 폴더만 접근하도록 제한",
    ],
  },
  {
    title: "쿠키의 운영과 거부",
    paragraphs: [
      "로그인 상태를 유지하기 위해 쿠키를 사용합니다. 브라우저의 개인정보 보호 설정에서 쿠키 저장을 거부할 수 있지만, 이 경우 로그인이 필요한 기능을 이용할 수 없습니다.",
      "저장한 링크의 썸네일을 표시할 때 브라우저가 해당 외부 사이트에 직접 접속할 수 있습니다.",
    ],
  },
  {
    title: "개인정보 보호책임자",
    items: [`책임자: ${OPERATOR_NAME}`, `연락처: ${CONTACT_EMAIL}`],
  },
  {
    title: "권익침해 구제방법",
    paragraphs: ["개인정보 침해에 대한 상담이나 분쟁 해결은 아래 기관에 신청할 수 있습니다."],
    items: [
      "개인정보분쟁조정위원회: 1833-6972 (www.kopico.go.kr)",
      "개인정보침해신고센터: 118 (privacy.kisa.or.kr)",
      "대검찰청: 1301 (www.spo.go.kr)",
      "경찰청: 182 (ecrm.police.go.kr)",
    ],
  },
  {
    title: "개인정보 처리방침의 변경",
    paragraphs: [
      `이 처리방침은 ${EFFECTIVE_DATE}부터 적용됩니다. 내용이 바뀌면 시행 7일 전부터 이 페이지에서 알립니다.`,
    ],
  },
];

/** 로그인하지 않아도 볼 수 있는 페이지 */
export default function PrivacyPage() {
  return (
    <main className="mx-auto flex w-full max-w-[672px] flex-col gap-6 break-keep px-4 py-8">
      <p>
        <Link href="/" className="logo-link text-lg font-bold">
          한입 <span className="text-[var(--accent)]">링크</span>
        </Link>
      </p>
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold leading-snug">개인정보 처리방침</h1>
        <p>
          {SERVICE_NAME}(이하 &quot;서비스&quot;)는 개인정보 보호법 제30조에 따라 이용자의
          개인정보를 보호하고 관련 고충을 처리하기 위해 다음과 같이 처리방침을 공개합니다.
        </p>
        <p className="text-[13px] text-[var(--text-sub)]">시행일: {EFFECTIVE_DATE}</p>
      </div>

      <nav aria-label="목차" className="rounded-xl border border-[var(--border)] p-4">
        <ol className="list-decimal pl-5">
          {SECTIONS.map(({ title }, index) => (
            <li key={title}>
              <a href={`#s${index + 1}`} className="logo-link">
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {SECTIONS.map(({ title, paragraphs, items, table }, index) => (
        <section key={title} id={`s${index + 1}`} className="flex scroll-mt-4 flex-col gap-3">
          <h2 className="text-lg font-bold leading-snug">
            {index + 1}. {title}
          </h2>
          {paragraphs?.map((paragraph) => (
            <p key={paragraph} className="break-words">
              {paragraph}
            </p>
          ))}
          {items && (
            <ul className="list-disc pl-5">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {table && (
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr>
                  {table.head.map((cell) => (
                    <th key={cell} className="border border-[var(--border)] px-3 py-2 text-left">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td
                        key={cell}
                        className="border border-[var(--border)] px-3 py-2 wrap-anywhere"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}
    </main>
  );
}
