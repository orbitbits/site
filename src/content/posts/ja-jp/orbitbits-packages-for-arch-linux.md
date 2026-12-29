---
title: "OrbitBitsのパッケージがArch Linuxに対応"
description: "OrbitBitsに署名付きのpacmanリポジトリができました。Arch LinuxでSmogとTildrをpacmanからインストールし、通常のシステム更新で新しいバージョンを受け取れます。"
author_description: "OrbitBitsの創業者兼CEOとして、組織の戦略的ビジョン、技術的方向性、製品開発を主導しています。Tildr、Smog、SeedCTL、ARGVUSをはじめとする同社の初期プロジェクトの構想と開発を担当しました。システム分析・開発の学位を持ち、アーキテクチャ、エンジニアリング、技術ソリューションの創出を中心に、10年以上のソフトウェア開発経験があります。"
source_hash: "31094939b9b8"
---

OrbitBitsは、Arch Linux向けの公式パッケージリポジトリを公開しました。最初に登録された製品は**Smog**と**Tildr**です。`pacman`でインストールでき、通常のシステム更新で新しいバージョンを受け取れます。

すでに提供しているAPTとRPMのリポジトリに加わるもので、すべて[packages.orbitbits.com](https://packages.orbitbits.com)から配信され、同じOrbitBitsの鍵で署名されています。

## 利用できるパッケージ

| パッケージ | バージョン | 説明 |
|---|---|---|
| `smog` | 0.4.0 | ファイル、フォルダ、空き領域、ブロックデバイスを上書き |
| `tildr` | 0.3.3 | シンボリックリンクとGitでHOMEディレクトリを管理、再現 |

どちらも`x86_64`向けにビルドされています。

## リポジトリを設定する

この設定は一度だけ必要です。

**1. OrbitBitsの鍵をダウンロードし、フィンガープリントを確認します。**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

フィンガープリントが次の値と完全に一致する場合だけ、先へ進んでください。

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. 鍵をpacmanに追加し、ローカルで署名します。**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. リポジトリを`/etc/pacman.conf`に追加します。**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. システムを更新し、必要なものをインストールします。**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

以後は`sudo pacman -Syu`で、OrbitBitsのパッケージもシステムと一緒に更新されます。

## 同じバイナリを、署名付きで

各パッケージには、そのバージョンのGitHubリリースで公開しているものと同じバイナリが入っています。再コンパイルは行わず、インストール中に何かをダウンロードすることもありません。

パッケージとリポジトリのデータベースは署名されており、上の設定では`SigLevel = Required`を使います。信頼する鍵による有効な署名がないパッケージを、pacmanは拒否します。

## リポジトリとAURのどちらを使うか

AURの`smog-bin`と`tildr-bin`も引き続き利用できます。どちらの方法でも、インストールされるプログラムは同じです。使い方に合うほうを選んでください。

- **OrbitBitsリポジトリ:** `pacman`だけでインストールと更新ができ、手元のマシンでは何もビルドしません。
- **AUR:** すでにAURヘルパーを使っていて、`PKGBUILD`を毎回確認したい場合に向いています。

同時にインストールできるのはどちらか一方だけです。AURからリポジトリへ移行するには、上の手順でリポジトリを設定し、新しいパッケージをインストールします。古いパッケージを削除するかどうかは、pacmanが確認します。

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

Tildrの設定とファイルはそのまま残ります。

## 今後について

Arch Linux向けパッケージは、両製品のリリース工程の一部になりました。SmogとTildrの新しいバージョンは、同じリリースからAPT、RPM、pacmanに届きます。

期待どおりに動作しない場合は、[Smog](https://github.com/orbitbits/smog/issues)または[Tildr](https://github.com/orbitbits/tildr/issues)のリポジトリでissueを作成してください。

[Smogを見る](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[Tildrを見る](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
