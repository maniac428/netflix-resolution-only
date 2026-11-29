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

[Netflix Plus 5.8 – TGSAN](https://greasyfork.org/en/scripts/478739-netflix-plus)은 사용 가능한 스트림 중 **최고 비트레이트만 사용**하도록 설정할 수 있고, 지원 환경에서는 **UHD를 우선**할 수 있습니다. 해상도 표시기와 함께 쓰면 실제로 어떤 해상도로 재생되는지 바로 확인할 수 있습니다.

[Netflix Plus 5.8 by TGSAN](https://greasyfork.org/en/scripts/478739-netflix-plus) can use only the **highest available bitrate** and **prefer UHD** on supported setups. Pair it with this resolution badge to see the actual playback resolution at a glance.

---

<sub>검색어 · Search keywords<br>
한국어: 넷플릭스 화질 확인 · 실제 재생 해상도 표시 · 넷플릭스 해상도 배지 · 템퍼몽키<br>
English: Netflix resolution checker · playback resolution display · video resolution overlay · Tampermonkey userscript</sub>
