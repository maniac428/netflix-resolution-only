# Netflix Resolution Only

넷플릭스에서 실제 재생 중인 영상의 픽셀 해상도(예: `1920 × 1080`)만 표시하는 Tampermonkey 유저스크립트입니다.

A Tampermonkey userscript that displays only the pixel resolution of the video currently playing on Netflix, such as `1920 × 1080`.

## 동작 예시 / Preview

![넷플릭스 재생 해상도 예시 / Netflix playback resolution example](./readme-example.png)

## 설치 안내 / Installation

### 설치 및 사용

1. [Tampermonkey](https://www.tampermonkey.net/)를 설치합니다.
2. 브라우저 확장 설정에서 Tampermonkey의 **사용자 스크립트 허용**을 켭니다. 항목이 없으면 [공식 안내](https://www.tampermonkey.net/faq.php#Q209)를 확인하세요.
3. [스크립트 설치](https://raw.githubusercontent.com/maniac428/netflix-resolution-only/main/netflix-resolution-only.user.js)를 열고 Tampermonkey의 **설치**를 누릅니다.
4. 넷플릭스를 새로고침합니다. 영상을 재생합니다.

코드만 열리면 Tampermonkey → **새 스크립트 만들기**에 전체 코드를 붙여넣고 `Ctrl+S`로 저장하세요. 업데이트할 때는 기존 스크립트의 코드를 교체합니다.

### Installation and usage

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Enable **Allow User Scripts** for Tampermonkey in your browser’s extension settings. If the option is missing, see the [official guide](https://www.tampermonkey.net/faq.php#Q209).
3. Open [Install script](https://raw.githubusercontent.com/maniac428/netflix-resolution-only/main/netflix-resolution-only.user.js) and click **Install** in Tampermonkey.
4. Refresh Netflix and play a video.

If the link only shows code, paste the full code into Tampermonkey → **Create a new script** and press `Ctrl+S`. To update, replace the code in your existing script.

[스크립트 소스 / Userscript source](./netflix-resolution-only.user.js)

## 함께 쓰기 / Use both scripts together

### 한국어

[Netflix Plus 5.8 – TGSAN](https://greasyfork.org/en/scripts/478739-netflix-plus)은 넷플릭스 웹 플레이어의 영상·음성·자막 옵션을 조정하는 유저스크립트입니다. [v5.8 소스](https://greasyfork.org/en/scripts/478739-netflix-plus/code)에서 다음 기능을 확인할 수 있습니다.

- **영상:** 호환되는 환경에서 UHD 우선 및 HDR·Dolby Vision 옵션을 제공합니다. 일부 환경에서는 1080p 재생 프로필도 요청합니다. 사용 가능한 스트림 중 최고 비트레이트만 선택하는 옵션도 있습니다.
- **음성·자막:** Dolby Digital Plus·Dolby Atmos 또는 HE-AAC 5.1 음성 프로필을 기기와 콘텐츠에 따라 사용할 수 있습니다. 더 많은 음성·자막 트랙을 표시하거나 IMSC 대신 SUP 자막을 선택하는 옵션도 있습니다.
- **재생 정보:** Tampermonkey 메뉴에서 플레이어 정보와 로그를 열 수 있습니다.

두 스크립트를 함께 쓰면 Netflix Plus 설정을 바꾼 뒤 배지에서 실제 재생 해상도를 확인할 수 있습니다. UHD·HDR 재생은 요금제, 콘텐츠, 브라우저와 기기 조건에 따라 달라집니다. [넷플릭스 공식 재생 조건](https://help.netflix.com/ko/node/23931)

### English

[Netflix Plus 5.8 by TGSAN](https://greasyfork.org/en/scripts/478739-netflix-plus) is a userscript that adjusts video, audio, and subtitle options in the Netflix web player. The following features are listed in the [v5.8 source](https://greasyfork.org/en/scripts/478739-netflix-plus/code).

- **Video:** Prefer UHD and request HDR or Dolby Vision on compatible setups. The script also requests 1080p playback profiles in some environments. An option can limit playback to the highest available bitrate.
- **Audio and subtitles:** Request Dolby Digital Plus, Dolby Atmos, or HE-AAC 5.1 profiles where the device and title support them. Options can show more audio and subtitle tracks or prefer SUP subtitles over IMSC.
- **Playback tools:** Open player information and logs from the Tampermonkey menu.

Use both scripts to check the actual playback resolution in the badge after changing Netflix Plus settings. UHD and HDR playback depend on your plan, title, browser, and device. [Official Netflix playback requirements](https://help.netflix.com/en/node/23931)

---

<sub>검색어 · Search keywords<br>
한국어: 넷플릭스 화질 확인 · 실제 재생 해상도 표시 · 넷플릭스 해상도 배지 · 템퍼몽키<br>
English: Netflix resolution checker · playback resolution display · video resolution overlay · Tampermonkey userscript</sub>
