# CodexMetrics

Codex 로컬 JSONL 세션을 읽기 전용으로 분석하는 Node.js 22+ 도구입니다. 토큰, 캐시, 한도 관측, 도구 호출, 대기 및 검증 결과를 집계합니다. BattleLab은 측정할 수 있는 프로젝트의 한 예이며, 사용하거나 검증하는 데 필요하지 않습니다.

```powershell
node tools/codex/session-metrics.mjs --workspace C:\path\to\project --format json
node --test tools/codex/session-metrics.test.mjs
node tools/codex/check-public-inputs.mjs
```

- [사용법 및 산정 기준](docs/CODEX_SESSION_METRICS.md)
- [작업환경 비교 절차](docs/CODEX_WORKFLOW_COMPARISON.md)
- [로컬 데이터 보호와 공개 전 점검](docs/PUBLICATION_CHECKLIST.md)

실제 세션 로그와 분석 결과는 저장소 밖에 두세요. 저장소 안에서 필요하면 무시 경로인 `.local/`을 사용하세요. CI는 실제 로그나 외부 계정 없이 합성 테스트만 실행합니다.
