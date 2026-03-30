---
name: cafe24-skin-debugger
description: |
  Cafe24 스킨 변경사항이 적용되지 않는 문제를 진단한다. 스코프/로드 순서/모듈 경계 분석을 통해 원인을 파악한다.
  사용 시기: (1) 스킨 업데이트가 보이지 않음 (2) CSS 오버라이드가 무시됨 (3) PC/모바일 차이 발생 (4) 모듈 스코프가 치환코드를 깸 (5) 레이아웃/import 경로 오류 (6) 사용자가 "변경사항이 안 보임", "스킨이 작동 안 함", "CSS가 적용 안 됨" 호소 시 (project)
---

# Cafe24 Skin Debugger

## 개요

Cafe24 템플릿, CSS 또는 JS 변경사항이 스토어프론트에 표시되지 않는 이유를 찾고, 스코프/로드 순서/모듈 경계 관련 안전하고 최소한의 수정 방안을 제시한다.

## 출처 참고사항

- 공식 문서 (doc/cafe24_api/design/*): 모듈 스코프와 치환코드 사용법
- 공식 요약 (doc/cafe24_api/SUMMARY.md): 템플릿 지시어와 모듈 제약사항
- 실무 기반: CSS 로드 순서/우선순위, 캐시/프리뷰 동작, JS 안전성 가이드

## 워크플로우

### 1) 활성 스킨 및 디바이스 범위 확인
- 활성 스킨 번호와 PC/모바일이 동일한 트리를 공유하는지 확인한다.
- 변경사항이 활성 스킨에 있는지, 다른 스킨에 있는지 확인한다.
- 모바일이 `mobile*`에 별도 업데이트가 필요한지 확인한다.

### 2) 진입점 및 import 확인
- `layout/basic/layout.html`에서 시작한다.
- 헤더/푸터 import와 `<!--@contents-->` 슬롯을 확인한다.
- `<!--@import-->` 경로가 존재하고 올바른지 확인한다.

### 3) CSS 로드 순서 및 우선순위
- 커스텀 CSS가 모듈 CSS 이후에 로드되는지 확인한다.
- `#header`, `#footer` 같은 기본 셀렉터가 커스텀 클래스를 덮어쓰는지 확인한다.
- 템플릿에서 페이지별 CSS 로딩 순서를 확인한다.

### 4) 모듈 스코프 및 치환코드
- `{$...}` 변수가 올바른 `module="..."` 안에 있는지 확인한다.
- 모듈 이름이 페이지와 일치하는지 확인한다 (product_listnormal, product_detail, Order_BasketPackage).
- 모듈 래퍼 노드를 삭제하거나 이동하지 않는다.

### 5) HTML 구조 및 JS 훅
- 렌더링된 템플릿에 대상 클래스/ID가 존재하는지 확인한다.
- JS 셀렉터가 서버 렌더링된 DOM과 일치하는지 확인한다.
- 클라이언트 측에서 Cafe24 데이터를 재조회하지 않는다.

### 6) 캐시 및 배포 확인
- 관리자 프리뷰 vs 실제 스토어프론트를 확인한다.
- 테마 캐시를 지우고 파일 타임스탬프 업데이트를 확인한다.
- API 업데이트를 사용하는 경우, 대상 `path`와 `skin_no`를 확인한다.

## 빠른 체크

- 활성 스킨과 디바이스 범위가 일치하는가?
- PC와 모바일 트리에 편집이 적용되었는가?
- 커스텀 CSS가 모듈 CSS 이후에 로드되는가?
- `<!--@layout-->`과 `<!--@contents-->`가 보존되었는가?
- 치환코드가 올바른 모듈 안에 있는가?
- 기본 `#header/#footer`가 오버라이드하지 않는가?

## 진단 명령어

빠른 확인을 위해 `rg` 사용:

```bash
rg -n "<!--@layout|<!--@contents|<!--@import|<!--@css|<!--@js" skin5
rg -n "module=\"|\\{\\$" skin5
rg -n "#header|#footer" skin5/layout/basic/css
rg -n "layout/basic/layout.html|header.html|footer.html" skin5
```

## 출력물

- 증거를 포함한 근본 원인 목록 (파일 경로 + 라인)
- 영향도 순으로 정렬된 수정 목록
- 모바일에 동일한 변경사항이 필요한지 여부

## 참고

- `references/cafe24-skin-debug-checklist.md`
- `references/cafe24-js-safety.md`
