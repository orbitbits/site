---
title: "이제 Arch Linux에서 OrbitBits 패키지를 사용할 수 있습니다"
description: "OrbitBits에 서명된 pacman 저장소가 생겼습니다. Arch Linux에서 pacman으로 Smog와 Tildr를 설치하고, 평소의 시스템 업데이트로 새 버전을 받으세요."
author_description: "OrbitBits의 창립자 겸 CEO로, 조직의 전략적 비전, 기술 방향, 제품 개발을 이끌고 있습니다. Tildr, Smog, SeedCTL, ARGVUS를 비롯한 회사 초기 프로젝트의 구상과 제작을 담당했습니다. 시스템 분석 및 개발 학위를 보유하고 있으며, 10년 이상의 소프트웨어 개발 경력을 바탕으로 아키텍처, 엔지니어링, 기술 솔루션 구축에 집중하고 있습니다."
source_hash: "31094939b9b8"
---

OrbitBits가 Arch Linux용 공식 패키지 저장소를 공개했습니다. **Smog**와 **Tildr**가 첫 번째로 등록된 두 제품입니다. `pacman`으로 설치하고, 평소의 시스템 업데이트로 새 버전을 받을 수 있습니다.

이 저장소는 이미 운영 중인 APT 및 RPM 저장소에 더해지는 것입니다. 모두 [packages.orbitbits.com](https://packages.orbitbits.com)에서 제공되며 같은 OrbitBits 키로 서명됩니다.

## 제공되는 패키지

| 패키지 | 버전 | 설명 |
|---|---|---|
| `smog` | 0.4.0 | 파일, 폴더, 여유 공간, 블록 장치를 덮어쓰기 |
| `tildr` | 0.3.3 | 심볼릭 링크와 Git으로 HOME 디렉터리를 관리하고 재현 |

두 패키지 모두 `x86_64`용으로 빌드되었습니다.

## 저장소 설정

이 설정은 한 번만 하면 됩니다.

**1. OrbitBits 키를 내려받고 지문을 확인합니다.**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

지문이 다음과 정확히 일치할 때만 계속하세요.

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. 키를 pacman에 추가하고 로컬에서 서명합니다.**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. 저장소를 `/etc/pacman.conf`에 추가합니다.**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. 시스템을 업데이트하고 필요한 것을 설치합니다.**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

이후에는 `sudo pacman -Syu`가 OrbitBits 패키지를 나머지 시스템과 함께 업데이트합니다.

## 같은 바이너리, 서명된 패키지

각 패키지에는 해당 버전의 GitHub 릴리스에 게시한 것과 같은 바이너리가 들어 있습니다. 다시 컴파일하지 않으며, 설치 중에 아무것도 내려받지 않습니다.

패키지와 저장소 데이터베이스는 서명되어 있고, 위 설정은 `SigLevel = Required`를 사용합니다. pacman은 신뢰하는 키의 유효한 서명이 없는 패키지를 거부합니다.

## 저장소와 AUR 중 무엇을 쓸까요?

AUR의 `smog-bin`과 `tildr-bin` 패키지는 계속 제공되며, 두 방법 모두 같은 프로그램을 설치합니다. 사용 방식에 맞는 쪽을 선택하세요.

- **OrbitBits 저장소:** `pacman`만으로 설치하고 업데이트하며, 사용자의 시스템에서 아무것도 빌드하지 않습니다.
- **AUR:** 이미 AUR 도우미를 사용하고 있고 `PKGBUILD`를 직접 검토하기를 선호한다면 적합합니다.

둘 중 하나만 설치할 수 있습니다. AUR에서 저장소로 옮기려면 위와 같이 저장소를 설정하고 새 패키지를 설치하세요. 이전 패키지를 제거할지는 pacman이 물어봅니다.

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

Tildr의 설정과 파일은 그대로 유지됩니다.

## 앞으로의 계획

Arch Linux 패키지는 이제 두 제품의 릴리스 과정에 포함됩니다. Smog와 Tildr의 새 버전은 같은 릴리스에서 APT, RPM, pacman으로 제공됩니다.

예상대로 작동하지 않는 부분이 있으면 [Smog](https://github.com/orbitbits/smog/issues) 또는 [Tildr](https://github.com/orbitbits/tildr/issues) 저장소에 이슈를 등록해 주세요.

[Smog 알아보기](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[Tildr 알아보기](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
