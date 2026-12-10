---
title: "SeedCTL 0.2.4 — 콜드 서명, macOS 지원, GPLv3 라이선스"
description: "SeedCTL 0.2.4는 EVM과 Bitcoin(PSBT)의 오프라인 콜드 서명, macOS 설치 프로그램, GPLv3로의 라이선스 변경을 도입해 안전한 에어갭 지갑 도구로서의 역할을 넓혔습니다."
author_description: "OrbitBits의 창립자 겸 CEO로, 조직의 전략적 비전, 기술 방향, 제품 개발을 이끌고 있습니다. Tildr, Smog, SeedCTL, ARGVUS를 비롯한 회사 초기 프로젝트의 구상과 제작을 담당했습니다. 시스템 분석 및 개발 학위를 보유하고 있으며, 10년 이상의 소프트웨어 개발 경력을 바탕으로 아키텍처, 엔지니어링, 기술 솔루션 구축에 집중하고 있습니다."
source_hash: "59753c6090f7"
---

SeedCTL 0.2.4를 출시했습니다. 시드 생성을 넘어 오프라인 트랜잭션 서명, 플랫폼 지원, 라이선스 정비까지 기능을 넓히는 여러 중요한 업데이트를 담았습니다.

## 콜드 서명(오프라인 트랜잭션 서명)

이번 릴리스의 대표 기능은 **콜드 서명**입니다. 개인 키를 네트워크에 연결된 환경에 노출하지 않고 에어갭 컴퓨터에서 트랜잭션에 서명할 수 있습니다.

### EVM(Ethereum, BSC, Polygon 등)

SeedCTL은 이제 `alloy` 크레이트를 사용해 모든 EVM 호환 체인의 서명되지 않은 raw 트랜잭션 hex에 서명할 수 있습니다. 흐름은 간단합니다.

1. 조회 전용 지갑(예: Rabby, MetaMask)에서 서명되지 않은 트랜잭션 hex를 얻습니다.
2. SeedCTL이 시드에서 개인 키를 파생합니다.
3. 지정한 체인 ID(예: Ethereum은 `1`, BSC는 `56`)를 사용해 개인 키로 hex에 서명합니다.
4. SeedCTL이 브로드캐스트할 수 있는 서명된 트랜잭션 hex를 출력합니다.

이를 통해 완전한 오프라인 서명 작업 흐름이 가능합니다. 네트워크에 연결된 컴퓨터에서 트랜잭션을 만들고 검토한 뒤, 서명되지 않은 hex를 USB로 에어갭 컴퓨터에 옮기고, SeedCTL로 서명한 다음, 서명된 hex를 다시 가져와 브로드캐스트합니다.

### Bitcoin(PSBT / BIP-174)

Bitcoin의 경우 SeedCTL은 [BIP-174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki)에 정의된 **PSBT(Partially Signed Bitcoin Transaction)** 표준을 채택합니다. Ledger, Trezor 같은 하드웨어 지갑에서 사용하는 것과 동일한 프로토콜이며, Electrum과 매끄럽게 연동됩니다.

흐름은 다음과 같습니다.

1. 온라인 지갑(예: Electrum)이 `.psbt` 파일을 만듭니다.
2. 파일을 에어갭 컴퓨터로 옮깁니다.
3. SeedCTL이 PSBT를 읽고, 파생한 개인 키로 서명한 뒤, 완전히 서명된 PSBT를 출력합니다.
4. 서명된 PSBT를 온라인 지갑으로 다시 가져와 브로드캐스트합니다.

이로써 SeedCTL은 오프라인 서명 작업 흐름에서 하드웨어 지갑의 현실적인 대안이 됩니다.

## macOS 설치 프로그램

SeedCTL은 이제 기존의 Linux 및 Windows 옵션과 함께 공식 macOS 설치 스크립트를 제공합니다.

```shell
# Install
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh)

# Uninstall
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh) --uninstall
```

이번 추가로 SeedCTL은 3대 주요 데스크톱 플랫폼을 모두 지원하게 되어 더 폭넓은 운영자가 사용할 수 있습니다.

## GPLv3 라이선스

프로젝트의 라이선스를 **GPLv3**로 변경했습니다. 이는 소프트웨어 자유에 대한 SeedCTL의 약속을 강화하며, 모든 수정 버전과 배포 버전이 오픈 소스로 유지되도록 보장합니다.

## 기타 개선 사항

- **오프라인 서명 강화** — 콜드 서명 작업 흐름을 위한 터미널 처리와 서명 검증을 개선했습니다.
- **워크스페이스 크레딧** — 저작자 표시를 위해 CLI 도움말 출력에 워크스페이스 크레딧을 표시합니다.
- **크로스 플랫폼 릴리스 빌드** — CI가 이제 Linux, macOS, Windows용 릴리스 자산을 동시에 생성합니다.
- **의존성 버전 정렬** — 일관된 빌드를 위해 프로젝트 전반의 워크스페이스 의존성을 동기화했습니다.
- **브랜딩 업데이트** — 프로젝트 로고타입을 새롭게 단장했습니다.

## 릴리스 아카이브

최신 바이너리와 체크섬은 [공식 릴리스 페이지](https://github.com/orbitbits/seedctl/releases)에서 다운로드하세요.
