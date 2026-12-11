# CodexMetrics

Codex 로컬 JSONL 세션을 읽기 전용으로 분석하는 Node.js 22+ 도구. 토큰, 캐시, 한도 관측, 도구 호출, 대기 및 검증 결과를 집계합니다. BattleLab에서 분리한 독립 프로젝트입니다.

```powershell
node tools/codex/session-metrics.mjs --workspace C:\path\to\project --format json
node --test tools/codex/session-metrics.test.mjs
```

- [사용법 및 산정 기준](docs/CODEX_SESSION_METRICS.md)
- [기존 작업 기준선](docs/CODEX_WORKFLOW_MEASUREMENT.md)
- [비교 절차](docs/CODEX_WORKFLOW_COMPARISON.md)
- [원본 BattleLab 커밋](https://github.com/0xc0deab1e/BattleLab/tree/5f5bfa9475f7e83998ccf9e8e45f36b353589129)

원본 로그, 상세 보고서, 계정 정보 및 인증 자료는 저장소에 추가하지 않습니다. 합성 테스트만 CI에서 실행합니다.
