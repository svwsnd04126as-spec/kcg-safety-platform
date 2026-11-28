"use client";

import { useEffect } from "react";
import { mountPlatform } from "@/lib/platformEngine";

export default function SafetyCulturePlatform() {
  useEffect(() => {
    const cleanup = mountPlatform();
    return cleanup;
  }, []);

  return (
    <>
      <div className="app">
        <aside className="aside">
          <div className="logo">
            <small>KCG · SPECIAL UNDERWATER RESCUE</small>
            <strong>
              중앙해양특수구조단
              <br />
              수중수색 안전문화 통합척도
            </strong>
            <small>조직·프로세스 평가 · 연구 적용 [A]</small>
          </div>
          <nav className="nav" id="nav" />
          <div className="aside-note">
            Chapter 1~16의 교재 개념 후보를 적용한 연구자 예비 측정도구입니다.
            잠수 투입 허가, 안전 보증, 자격·건강 판정, 인사평가용이 아닙니다.
          </div>
        </aside>

        <main className="main">
          <div className="head">
            <div className="head-left">
              <div className="eyebrow">
                EVIDENCE-FIRST · YES / NO · CLOSED-LOOP FEEDBACK
              </div>
              <h1 id="pageTitle">안전문화 통합 대시보드</h1>
              <div className="muted small" id="profileHint" />
            </div>

            <div className="head-right">
              <div className="dadem-brand">
                <img
                  alt="동아대학교 대학원 재난관리학과 OI"
                  src="/dadem-logo.png"
                />
                <div className="brand-text">
                  동아대학교 대학원
                  <br />
                  재난관리학과
                </div>
              </div>
              <div className="toolbar no-print">
                <button className="btn primary" data-nav="workshop" type="button">
                  교재학습·실습 9영역
                </button>
                <button className="btn" data-act="report" type="button">
                  보고서 보기
                </button>
                <button className="btn" data-act="copy" type="button">
                  보고서 복사
                </button>
                <button className="btn" data-act="export" type="button">
                  JSON 백업
                </button>
              </div>
            </div>
          </div>

          <div aria-live="polite" className="small muted" id="saveState" />
          <div id="view" />
          <div className="footer">
            본 도구는 사용자 제공 제1~16장 HTML과 보조 교육·웹 설계서를 기반으로
            제작한 [A] 연구·실습 시제품입니다. 원문 미확인 항목은 공식 안전
            기준이 아닙니다. 모든 자료는 현재 브라우저에 저장되며 서버와
            동기화되지 않습니다. 실명·건강정보·작전기밀을 입력하지 마세요.
          </div>
        </main>
      </div>
      <input accept=".json,application/json" hidden id="file" type="file" />
    </>
  );
}
