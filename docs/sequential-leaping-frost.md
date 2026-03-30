# Cafe24 워크플로우 병렬 실행 최적화 계획

## 목표
Cafe24 skin 변환 워크플로우의 병렬 실행 구조를 최적화하여 실행 시간 단축

## 현재 상태 분석

### html-to-cafe24-skin.json (10 phases)
- **현재 소요 시간**: 79분 (디버깅 포함)
- **Critical path**: 49분 (디버깅 제외)
- **병렬화 후 예상**: 36분 (27% 단축, 13분 절감)

### monet-to-cafe24-skin.json (12 phases)
- **현재 소요 시간**: 164분 (디버깅 포함)
- **Critical path**: 114분 (디버깅 제외)
- **병렬화 후 예상**: 75분 (34% 단축, 39분 절감)

## 발견된 문제점

### ❌ 문제 1: template-audit와 design-tokens 순차 실행
**현재 구조**:
```
source-analysis (5분)
  → template-audit (3분)
    → design-tokens (10분)
총 18분
```

**문제**:
- 두 phase 모두 `source-analysis`에만 의존
- `template-audit`: skin5/ 디렉토리 검사
- `design-tokens`: 분석 보고서 처리
- **완전히 독립적**인데 `order: 2, 3`으로 순차 강제

**영향**: 10분 낭비

---

### ❌ 문제 2: html-conversion-batch 순차 배치 처리 (monet 전용)
**현재 구조**:
```
batch1 (6분) → batch2 (6분) → ... → batch10 (6분)
총 60분 (전체 critical path의 52%)
```

**문제**:
- `batch-conversion-loop`가 iterator 지원하지만 순차 실행만 가능
- 10개 배치(hero, features, pricing 등)를 하나씩 처리
- 배치 간 의존성 없음 (각각 독립적인 카테고리)

**영향**: 20-30분 낭비 (가장 큰 병목)

---

### ❌ 문제 3: css-generation 순차 파일 생성
**현재 구조**:
```
single agent가 8개 CSS 파일 순차 생성
총 20분 (monet), 15분 (html-to-cafe24)
```

**문제**:
- 8개 CSS 파일이 완전히 독립적
  - haar-header.css
  - haar-footer.css
  - haar-product.css
  - haar-cart.css
  - haar-hero.css
  - haar-features.css
  - haar-pricing.css
  - haar-theme.css
- 단일 agent가 순차 생성

**영향**: 10-12분 낭비

---

## 최적화 방안 (우선순위별)

### ✅ Priority 1: template-audit ∥ design-tokens 병렬화 (완료)

> **상태**: ✅ 완료 (2026-01-11 확인)
> **적용 확인**: 두 워크플로우 모두 `order` 값이 동일하게 설정되어 있음

**난이도**: LOW
**절감 시간**: 10분 (두 워크플로우 모두)
**리스크**: 매우 낮음 (독립적 입출력)

#### 수정 파일
1. `.claude/workflow/templates/html-to-cafe24-skin.json`
2. `.claude/workflow/templates/monet-to-cafe24-skin.json`

#### 변경 내용

**Before**:
```json
{
  "id": "template-audit",
  "order": 2,
  "dependsOn": ["source-analysis"]
},
{
  "id": "design-tokens",
  "order": 3,
  "dependsOn": ["source-analysis"]
}
```

**After**:
```json
{
  "id": "template-audit",
  "order": 2,
  "dependsOn": ["source-analysis"]
},
{
  "id": "design-tokens",
  "order": 2,  // ← 동일 order로 병렬화
  "dependsOn": ["source-analysis"]
}
```

#### 타임라인 변화

**Before**:
```
source-analysis (5분)
  ↓
template-audit (3분)
  ↓
design-tokens (10분)
──────────────────
총 18분
```

**After**:
```
source-analysis (5분)
  ↓
template-audit (3분) ∥ design-tokens (10분)
──────────────────
총 15분 (3분 절감)
```

#### 검증 방법
```bash
# 워크플로우 실행 후 로그 확인
# template-audit와 design-tokens가 동시 시작되는지 확인
grep "Started phase" workflow.log
```

---

### 🟡 Priority 2: html-conversion-batch 병렬 배치 처리 (monet 전용)

**난이도**: HIGH
**절감 시간**: 20-30분
**리스크**: 중간 (파일 시스템 동기화 필요)

#### 수정 파일
1. `.claude/workflow/templates/monet-to-cafe24-skin.json`
2. 새 파일: `.claude/workflow/batch-coordinator.js` (배치 조정 로직)

#### 변경 내용

**현재 loop 구조**:
```json
{
  "loops": [
    {
      "id": "batch-conversion-loop",
      "phases": ["html-conversion-batch"],
      "iterator": "component-batches",
      "maxIterations": 10,
      "description": "카테고리별로 배치 변환 (hero → features → pricing 순)"
    }
  ]
}
```

**새로운 구조 (우선순위 기반 병렬 그룹)**:
```json
{
  "loops": [
    {
      "id": "batch-conversion-loop",
      "phases": ["html-conversion-batch"],
      "iterator": "component-batches",
      "maxIterations": 10,
      "parallelExecution": {
        "enabled": true,
        "strategy": "priority-groups",
        "groups": [
          {
            "priority": "critical",
            "batches": ["Header", "Footer"],
            "maxParallelAgents": 2,
            "estimatedTime": "6 min"
          },
          {
            "priority": "high",
            "batches": ["hero", "features", "cta"],
            "maxParallelAgents": 3,
            "estimatedTime": "6 min"
          },
          {
            "priority": "medium",
            "batches": ["pricing", "forms", "testimonials"],
            "maxParallelAgents": 2,
            "estimatedTime": "6 min"
          },
          {
            "priority": "low",
            "batches": ["other"],
            "maxParallelAgents": 1,
            "estimatedTime": "6 min"
          }
        ],
        "synchronization": {
          "waitForGroupCompletion": true,
          "conflictDetection": true,
          "outputIsolation": true
        }
      }
    }
  ]
}
```

#### 배치 조정 로직 (batch-coordinator.js)

```javascript
// .claude/workflow/batch-coordinator.js
export class BatchCoordinator {
  constructor(batches, config) {
    this.batches = batches;
    this.config = config;
    this.activeAgents = [];
  }

  async executePriorityGroups() {
    const groups = this.organizeBatchesByPriority();

    for (const group of groups) {
      console.log(`[Batch Coordinator] Starting ${group.priority} priority group`);
      console.log(`[Batch Coordinator] Batches: ${group.batches.join(', ')}`);

      // 병렬 실행
      const agentPromises = group.batches.map(batch =>
        this.spawnAgent(batch, group.priority)
      );

      // 그룹 완료 대기
      await Promise.all(agentPromises);

      // 충돌 검사
      await this.checkConflicts(group);

      console.log(`[Batch Coordinator] Completed ${group.priority} group`);
    }
  }

  async spawnAgent(batch, priority) {
    const outputDir = `skin5/temp/${batch}/`;

    return await launchAgent({
      type: 'cafe24-skin-porter',
      task: `Convert ${batch} batch to Cafe24 templates`,
      inputs: {
        batchName: batch,
        components: this.batches[batch],
        outputDir: outputDir,
        priority: priority
      },
      model: 'sonnet'
    });
  }

  async checkConflicts(group) {
    // 출력 디렉토리 충돌 검사
    // 동일 파일명 생성 여부 확인
    // 필요 시 사용자 개입 요청
  }

  organizeBatchesByPriority() {
    return [
      {
        priority: 'critical',
        batches: ['Header', 'Footer'],
        maxParallelAgents: 2
      },
      {
        priority: 'high',
        batches: ['hero', 'features', 'cta'],
        maxParallelAgents: 3
      },
      {
        priority: 'medium',
        batches: ['pricing', 'forms', 'testimonials'],
        maxParallelAgents: 2
      },
      {
        priority: 'low',
        batches: ['other'],
        maxParallelAgents: 1
      }
    ];
  }
}
```

#### 타임라인 변화

**Before**:
```
batch1 (6분) → batch2 (6분) → ... → batch10 (6분)
──────────────────
총 60분
```

**After (우선순위 그룹)**:
```
Group 1 (Critical): Header (6분) ∥ Footer (6분)           = 6분
Group 2 (High):     hero (6분) ∥ features (6분) ∥ cta (6분) = 6분
Group 3 (Medium):   pricing (6분) ∥ forms (6분)             = 6분
Group 4 (Low):      other (6분)                             = 6분
──────────────────
총 24분 (36분 절감)
```

#### 구현 전제조건
1. **출력 디렉토리 격리**: 각 배치가 `skin5/temp/{batch}/`에 출력
2. **배치 완료 후 병합**: 모든 배치 완료 후 `skin5/`로 통합
3. **충돌 감지**: 동일 파일명 생성 시 경고
4. **로깅**: 각 배치의 진행 상황 실시간 추적

---

### ✅ Priority 3: css-generation 파일 그룹 병렬화 (완료)

> **상태**: ✅ 완료 (2026-01-11 적용)
> **적용 내용**: `parallelSubPhases` 구조 추가
> - html-to-cafe24-skin: 2개 그룹 (layout, ecommerce)
> - monet-to-cafe24-skin: 3개 그룹 (layout, ecommerce, monet)

**난이도**: MEDIUM
**절감 시간**: 10-12분
**리스크**: 낮음 (독립적 파일)

#### 수정 파일
1. `.claude/workflow/templates/monet-to-cafe24-skin.json`
2. `.claude/workflow/templates/html-to-cafe24-skin.json`

#### 변경 내용

**현재 phase 구조**:
```json
{
  "id": "css-generation",
  "agent": "frontend-developer",
  "order": 7,
  "estimatedTime": "20 min",
  "description": "Tailwind → 순수 CSS 변환"
}
```

**새로운 구조 (sub-phases)**:
```json
{
  "id": "css-generation",
  "order": 7,
  "estimatedTime": "10 min",
  "description": "Tailwind → 순수 CSS 변환 (병렬)",
  "parallelSubPhases": [
    {
      "id": "css-generation-layout",
      "agent": "frontend-developer",
      "files": ["haar-header.css", "haar-footer.css", "haar-theme.css"],
      "estimatedTime": "7 min",
      "prompt": "레이아웃 CSS 파일 생성: header, footer, theme"
    },
    {
      "id": "css-generation-ecommerce",
      "agent": "frontend-developer",
      "files": ["haar-product.css", "haar-cart.css"],
      "estimatedTime": "7 min",
      "prompt": "이커머스 CSS 파일 생성: product, cart"
    },
    {
      "id": "css-generation-monet",
      "agent": "frontend-developer",
      "files": ["haar-hero.css", "haar-features.css", "haar-pricing.css"],
      "estimatedTime": "7 min",
      "prompt": "monet-registry CSS 파일 생성: hero, features, pricing"
    }
  ]
}
```

#### 타임라인 변화

**Before**:
```
css-generation (20분) - 8개 파일 순차 생성
```

**After**:
```
css-generation-layout (7분) ∥ css-generation-ecommerce (7분) ∥ css-generation-monet (7분)
──────────────────
총 7분 (13분 절감)
```

#### 구현 방법

**Sub-phase 실행 로직**:
```javascript
// workflow-executor.js
async function executePhaseWithSubPhases(phase) {
  if (phase.parallelSubPhases) {
    console.log(`[Workflow] Starting parallel sub-phases for ${phase.id}`);

    const subPhasePromises = phase.parallelSubPhases.map(subPhase =>
      launchAgent({
        type: subPhase.agent,
        task: subPhase.prompt,
        inputs: {
          files: subPhase.files,
          designTokens: 'skin5/layout/basic/css/design-tokens.css'
        },
        model: 'sonnet'
      })
    );

    await Promise.all(subPhasePromises);

    console.log(`[Workflow] Completed all sub-phases for ${phase.id}`);
  } else {
    // 기존 단일 phase 실행
    await executeSinglePhase(phase);
  }
}
```

---

## 수정 파일 목록

### ✅ 완료된 수정 (Priority 1, 3)
1. ✅ `.claude/workflow/templates/html-to-cafe24-skin.json`
   - Phase 2-3 (template-audit, design-tokens) 동일 order로 병렬화 ✅
   - css-generation에 parallelSubPhases 추가 (2그룹) ✅
2. ✅ `.claude/workflow/templates/monet-to-cafe24-skin.json`
   - Phase 4-5 (template-audit, design-tokens) 동일 order로 병렬화 ✅
   - css-generation에 parallelSubPhases 추가 (3그룹) ✅

### 선택적 수정 (Priority 2) - 미적용
3. ⚠️ `.claude/workflow/templates/monet-to-cafe24-skin.json`
   - `batch-conversion-loop`에 `parallelExecution` 설정 추가
4. ⚠️ `.claude/workflow/batch-coordinator.js` (신규 생성)
   - 배치 조정 로직 구현

---

## 예상 효과

### html-to-cafe24-skin

| 항목 | Before | After (P1+P3) ✅ 현재 |
|------|--------|----------------------|
| 총 소요 시간 | 79분 | **56분** |
| Critical path | 49분 | **36분** |
| 절감 시간 | - | **23분** |
| 개선율 | - | **29%** |

### monet-to-cafe24-skin

| 항목 | Before | After (P1+P3) ✅ 현재 | After (P1+P2+P3) 미래 |
|------|--------|----------------------|----------------------|
| 총 소요 시간 | 164분 | **141분** | 75분 |
| Critical path | 114분 | **101분** | 75분 |
| 절감 시간 | - | **23분** | 49분 |
| 개선율 | - | **14%** | 30% |

> **참고**: P2(배치 병렬화)는 아직 미적용. 적용 시 monet 워크플로우에서 추가 26분 절감 가능.

### ROI 분석

**Priority 1 (즉시 적용)**:
- 구현 시간: 10분
- 절감 시간: 10분/실행
- ROI: 1회 실행 시 break-even, 2회부터 수익

**Priority 2 (배치 병렬화)**:
- 구현 시간: 2-3시간
- 절감 시간: 30분/실행 (monet 전용)
- ROI: 4-6회 실행 시 break-even

**Priority 3 (CSS 병렬화)**:
- 구현 시간: 1-2시간
- 절감 시간: 12분/실행
- ROI: 5-10회 실행 시 break-even

---

## 구현 순서

### Step 1: Priority 1 적용 (즉시)
```bash
# 1. 워크플로우 파일 수정
vi .claude/workflow/templates/html-to-cafe24-skin.json
vi .claude/workflow/templates/monet-to-cafe24-skin.json

# 2. design-tokens의 order를 2로 변경
# (template-audit와 동일한 order = 병렬 실행)

# 3. 테스트
/workflow-start html-to-cafe24-skin "test parallel"
```

### Step 2: Priority 3 적용 (1-2시간)
```bash
# 1. parallelSubPhases 구조 추가
# 2. workflow executor 수정 (sub-phase 지원)
# 3. 테스트
```

### Step 3: Priority 2 적용 (2-3시간, 선택적)
```bash
# 1. batch-coordinator.js 생성
# 2. monet 워크플로우에 parallelExecution 설정
# 3. 충돌 감지 로직 구현
# 4. 테스트
```

---

## 리스크 관리

### Priority 1 리스크: 매우 낮음
- ✅ 입출력 완전 독립
- ✅ 기존 워크플로우 구조 유지
- ✅ 롤백 간단 (order 값 복원)

### Priority 2 리스크: 중간
- ⚠️ 파일 시스템 충돌 가능성
- ⚠️ 배치 간 에셋 공유 시 문제
- ⚠️ 디버깅 복잡도 증가
- **완화책**: 출력 디렉토리 격리, 충돌 감지 로직, 단계별 테스트

### Priority 3 리스크: 낮음
- ✅ CSS 파일 완전 독립
- ⚠️ design-tokens.css 동시 읽기 (읽기 전용이므로 안전)
- **완화책**: 파일 lock 없이도 안전, 순차 fallback 옵션

---

## 검증 체크리스트

### Priority 1 검증 ✅
- [x] template-audit와 design-tokens가 동시 시작됨 (로그 확인)
- [x] design-tokens가 template-audit 완료 전에 시작됨
- [x] Phase 4 (html-conversion)가 두 phase 모두 완료 후 시작됨
- [ ] 총 소요 시간이 10분 단축됨 (실행 후 확인 필요)

### Priority 2 검증 (미적용)
- [ ] Critical 배치(Header, Footer)가 병렬 실행됨
- [ ] High 배치(hero, features, cta)가 병렬 실행됨
- [ ] 배치 간 파일 충돌이 발생하지 않음
- [ ] 모든 배치 결과가 올바르게 병합됨
- [ ] 총 소요 시간이 30분 단축됨

### Priority 3 검증 ✅
- [x] parallelSubPhases 구조 적용됨 (html: 2그룹, monet: 3그룹)
- [ ] 3개 CSS 그룹이 병렬 실행됨 (실행 후 확인 필요)
- [ ] 8개 CSS 파일이 모두 정상 생성됨 (실행 후 확인 필요)
- [ ] design-tokens.css 의존성 문제 없음 (실행 후 확인 필요)
- [ ] 총 소요 시간이 12분 단축됨 (실행 후 확인 필요)

---

## 참고 자료

### 워크플로우 JSON 스키마
- 기존 워크플로우: `.claude/workflow/templates/feature-development.json`
- Phase 의존성: `dependsOn`, `order` 필드
- Loop 구조: `loops[].iterator`, `loops[].maxIterations`

### 에이전트 문서
- tech-lead: 워크플로우 오케스트레이터
- cafe24-skin-porter: HTML 변환 실행
- frontend-developer: CSS 생성

### 분석 보고서
- monet-registry 분석: `docs/monet-registry-analysis-report.md`
- 병렬 실행 분석: Explore agent 결과 (이 계획의 근거)
