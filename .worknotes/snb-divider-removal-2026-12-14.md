# SNB 구분선 제거 · 2026-12-14

- 공용 Sidebar와 SideNavLink는 선택 행을 배경색과 글자 굵기로 표시한다. 명시적으로 요청한 rail 링크 변형은 유지한다. 모바일 drawer와 데스크톱에서 섹션 제목과 간격이 그룹을 구분한다.
- 너비 조절 핸들은 hover 또는 드래그 시 경계를 표시한다. 키보드 포커스와 방향키 너비 조절, 접기, 접근 가능한 그룹 이름과 현재 페이지 상태를 유지한다.
- UI 문서 탐색과 PRISM 문서 탐색의 상시 구분선을 제거했다. Studio v2의 현재 페이지와 현재 문서 위치는 같은 선택 배경을 사용한다.
- 설치용 최신 세 항목은 pyd-sidebar, pyd-navigation, pyd-design-modes다. Studio v2 배포본은 /r/v2/studio.json 및 /r/v2/studio.css에서 제공된다. 기존 고정 설치 URL은 과거 소스를 계속 제공한다.
- 로컬 프로덕션 빌드 및 Chromium에서 Basic·Glass 데스크톱 그룹·행·테두리, hover·키보드 너비 변경, 접기와 링크 이동을 검사했다. 390px에서 모바일 drawer를 열고 링크를 선택하면 닫혔다. 390·1440px에서 Studio 선택과 PRISM 문서 탐색을 검사했다.
- 새 registry 스냅숏은 sha256-a9128f379a408dc5b925e2b133e0f3e9062aad98201dbf0c5e02ac1467d04f53이다. 적용 대상은 UI 카탈로그와 신규 설치 소스다. Jobs 배포에는 변경을 적용하지 않았다.
