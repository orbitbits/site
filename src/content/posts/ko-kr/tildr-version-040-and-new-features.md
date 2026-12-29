---
title: "Tildr 0.4.0 — 변경 사항을 확인하고, 이해하고, 되돌리기"
description: "Tildr 0.4.0에는 새로운 명령 8개가 추가되었습니다. 파일을 비교하고, 작업을 되돌리고, 비밀 정보가 Git에 들어가기 전에 막고, 컴퓨터마다 프로필을 자동으로 선택하세요."
author_description: "OrbitBits의 창립자 겸 CEO로, 조직의 전략적 비전, 기술 방향, 제품 개발을 이끌고 있습니다. Tildr, Smog, SeedCTL, ARGVUS를 비롯한 회사 초기 프로젝트의 구상과 제작을 담당했습니다. 시스템 분석 및 개발 학위를 보유하고 있으며, 10년 이상의 소프트웨어 개발 경력을 바탕으로 아키텍처, 엔지니어링, 기술 솔루션 구축에 집중하고 있습니다."
source_hash: "c7eed317e1d6"
---

Tildr 0.4.0을 사용할 수 있습니다. 0.3.4 버전은 파일을 더 안전하게 만들었습니다. 이번 버전은 파일에 어떤 일이 일어나는지 이해하도록 돕고, 문제가 생겼을 때 되돌릴 방법을 제공합니다. 새로운 명령 8개를 추가하고 기존 명령도 많이 개선했습니다.

> **스크립트에서 Tildr를 사용하나요?** **업그레이드하기 전에**를 읽어 주세요. 이제 `tildr add` 명령은 파일이 비밀 정보로 보이면 중단합니다.

## 무엇이 왜 바뀌었는지 확인

- **`tildr diff`** 명령은 홈 디렉터리와 저장소를 비교합니다. `--profile` 옵션을 두 번 사용하면 두 프로필을 서로 비교합니다.
- **`tildr why`** 명령은 한 파일에 대해 어떤 프로필이 활성인지, 어떤 사본이 사용 중인지, 그 때문에 어떤 사본이 가려졌는지 설명합니다.
- **`tildr log`** 명령은 홈 디렉터리의 경로로 파일의 기록을 보여 줍니다. 삭제된 파일도 볼 수 있습니다.

## 변경을 유지하거나 되돌리기

일부 프로그램은 설정을 저장할 때 링크를 일반 파일로 바꿉니다. 지금까지는 그 파일을 저장소의 사본으로 덮어써야 했습니다. 이제는 직접 선택할 수 있습니다.

```sh
tildr diff ~/.gitconfig
tildr adopt ~/.gitconfig
```

`tildr adopt` 명령은 홈 디렉터리의 버전을 유지하여 저장소로 옮기고 링크를 다시 만듭니다.

마음이 바뀌면 **`tildr undo`** 명령으로 Tildr가 마지막으로 커밋한 작업을 되돌릴 수 있습니다. 기록을 다시 쓰지 않고 새 커밋을 추가하므로 동기화한 뒤에도 안전합니다.

**`tildr prune`** 명령은 저장소에 더 이상 없는 파일을 가리키는 링크를 제거합니다.

## 비밀 정보를 입구에서 차단

이제 `tildr add` 명령은 무언가를 옮기기 전에 개인 키, 액세스 토큰, 그리고 `.env`, `.netrc` 같은 파일을 찾습니다. 취소하거나, 파일을 암호화하거나, 그대로 추가할 수 있습니다. 바로 암호화하려면 `--secret` 옵션을 사용하세요.

```sh
tildr add --secret ~/.netrc
tildr secret status
```

**`tildr secret status`** 명령은 마지막으로 암호화한 뒤 바뀐 비밀 정보를 암호 문구를 묻지 않고 알려 줍니다.

## 컴퓨터마다 알맞은 프로필 선택

컴퓨터를 한 번만 설명해 두면 Tildr가 호스트 이름, 운영 체제 또는 환경 변수에 따라 각 컴퓨터에서 알맞은 프로필을 선택합니다.

```sh
tildr profile match work --host 'work-*'
```

`tildr profile set` 명령으로 선택한 프로필은 여전히 우선합니다. 다시 규칙을 따르려면 `tildr profile set --auto` 명령을 실행하세요.

## 나만의 명령 실행

**`tildr hook`** 명령은 Tildr가 링크를 업데이트하거나 다른 컴퓨터의 변경 사항을 받은 뒤에 명령을 실행합니다. 예를 들어 프로그램을 다시 불러올 수 있습니다.

```sh
tildr hook add apply 'tmux source-file ~/.tmux.conf'
```

훅은 저장소와 함께 이동하지만, 새 컴퓨터에서는 `tildr hook approve` 명령으로 승인하기 전까지 실행되지 않습니다.

## 그 밖의 개선

- **`tildr config`** 명령은 설정을 읽고 변경하며, 저장하기 전에 각 값을 확인합니다.
- **`tildr backup restore`** 명령은 백업을 복원하고 현재 저장소의 사본을 보관합니다.
- **`tildr doctor --fix`** 명령은 없거나 오래된 링크를 복구합니다.
- **`tildr suggest --add`** 명령을 사용하면 제안된 파일을 목록에서 선택할 수 있으며, 이제 더 많은 프로그램을 인식합니다.
- **`tildr git`** 명령은 저장소에서 모든 Git 명령을 실행합니다.
- `list`, `stats`, `doctor`, `profile list`, `apply --check` 명령에서 `--json` 옵션을 사용할 수 있습니다.
- 셸 자동 완성이 이제 파일, 프로필, 그룹을 제안합니다.

[문서](/tildr/documentation/)도 검토하고 새로 정리했습니다.

## 업그레이드하기 전에

- **스크립트와 파일 관리자 플러그인:** 터미널이 없으면 `tildr add` 명령은 비밀 정보로 보이는 파일을 거부하고 아무것도 바꾸지 않습니다. 암호화하려면 `--secret` 옵션을, 그대로 추가하려면 `--allow-secrets` 옵션을 사용하세요.
- **셸 자동 완성:** 새로운 제안을 받으려면 `tildr completions` 명령으로 스크립트를 다시 생성하세요.
- **프로필 규칙:** `tildr profile match` 명령을 사용하기 전에 모든 컴퓨터를 업그레이드하세요. 이전 버전은 프로필을 변경할 때 규칙을 지울 수 있습니다.

## Tildr 0.4.0 받기

Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

APT, RPM 또는 [pacman](/blog/orbitbits-packages-for-arch-linux/)용 OrbitBits 저장소에서 Tildr를 설치했다면 새 버전은 일반 시스템 업데이트로 제공됩니다.

바이너리, 서명된 체크섬, 변경 목록은 [릴리스 페이지](https://github.com/orbitbits/tildr/releases/tag/v0.4.0)에 있습니다.

[Tildr 설치](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[문서 읽기](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
