Project Information: 프로젝트 소개, 주요 기능 및 원본 Sample Project URL
:공부할 과목을 관리하는 프로젝트입니다. 제공된 원본 프로젝트를 바탕으로 본인 과목들과 디자인을 변경하고 요구된 기능을 추가했습니다.

원본 프로젝트 https://github.com/2026-2-OSS/week11_sample_project

Installation: 설치·실행 방법 및 실행 화면

git clone https://github.com/suachu/week11_sample_project.git
cd week11_sample_project
npm install
npm run dev

Source Code Exploration: 주요 파일 3개, Component와 Props 관계, useState 및 Event 분석, 주요 코드 2개 설명

App.jsx: 전체 화면 배치
CourseList.jsx: 과목 state 관리
CourseItem.jsx: 과목 개별 정보, 상태 체크박스, 삭제 버튼.

CourseList는 부모 컴포넌트 CourseItem는 자식 컴포넌트입니다.
course props로 과목 정보를 전달하고 onDelete과 onToggle props로 삭제와 완료 상태 변경 함수를 전달합니다. 

CourseList는 useState로 과목 목록, 입력값을 관리합니다. 

Customizing: 수정한 데이터, 텍스트, 스타일 및 파일명
Course.js
App.jsx
index.html
App.css

Feature Extension: 구현한 기능 2개 이상, 주요 코드 및 동작 결과
과목 등록 
완료 상태 변경
과목 검색

Deployment: 실제 접근 가능한 Vercel URL
https://week11sampleproject.vercel.app

Weekly Review:
새롭게 배운 내용 3가지
원본 프로젝트 구조
Props 전달 방식
state와 이벤트 관계

어려웠던 점과 해결 방법
state를 바꾸는 방식
자식 컴포넌트가 함수를 호출하고 부모 컴포넌트가 state를 변경하는 것을 배웠습니다.

AI 활용 내용 및 느낀 점
학습과 구조 이해에 도움을 받았습니다.