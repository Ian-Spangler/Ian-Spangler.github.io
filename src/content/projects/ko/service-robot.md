---
title: SLAM 기반 음성 대화형 서비스 로봇 (Medi-Buddy)
summary: SLAM과 Nav2로 주행하며 환자의 질문에 음성으로 답하는 병원용 실내 안내 로봇입니다. 연산이 많은 AI는 엣지 서버에서 실행합니다.
category: personal-academic
org: SeSAC [Intel] Smart AI master, 서울
period: 2025년 11월 – 12월
team: 팀 프로젝트 · 6명
order: 2
tags: [ROS 2, SLAM, Nav2, ros2_control, Docker, Streamlit]
cover: ../../../assets/projects/medi-buddy.jpg
coverAlt: 검은색 메카넘 휠 베이스 위에 흰색 3D 프린팅 본체를 얹은 Medi-Buddy 로봇. 위에 라이다, 웹캠, 간단한 얼굴이 표시된 화면과 스피커가 달려 있습니다.
gallery:
  - src: ../../../assets/projects/medi-buddy-cad.png
    alt: Medi-Buddy 로봇 본체의 앞면과 뒷면 CAD 렌더링.
    caption: 로봇 본체 CAD (팀원 설계)
youtube:
  - id: SJN8LofmymE
    title: Medi-Buddy 주행
    vertical: true
  - id: tzHpXOOdQ9A
    title: Medi-Buddy 사용자 인터페이스
links:
  - label: 로봇 코드 (팀 저장소의 제 브랜치)
    url: https://github.com/Baby-Pup/Medi-Buddy/tree/ian
---

## 문제

병원은 길을 찾기 어렵고, 많은 고령 환자에게 터치스크린 키오스크는 사용하기 어렵습니다. 병원 안에서 환자를 안내하고 질문에 음성으로 답하는 로봇을 만들었습니다.

## 시스템 개요

![아키텍처 다이어그램: 로봇은 센서(2D 라이다, 웹캠, 마이크), SLAM, Nav2, 메카넘 베이스용 ros2_control을 실행합니다. 로봇과 엣지 서버는 같은 ROS 도메인의 Docker 환경에서 ROS 2 토픽(음성, 이미지, 텍스트, 로봇 상태)을 주고받습니다. 서버는 음성 인식(Whisper), 의도 분류(BERT), LLM(OpenAI API), 음성 합성, 얼굴 인식과 OCR을 실행합니다. Streamlit 웹 GUI가 로봇 상태를 보여 줍니다.](../../../assets/diagrams/service-robot.svg)

## 팀이 만든 것

- 지도에 목적지를 표시한 2D 라이다 SLAM 매핑과 Nav2 내비게이션.
- 음성 파이프라인: 로봇이 음성을 녹음해 퍼블리시하면, 서버가 Whisper로 텍스트로 변환하고 BERT 모델로 의도를 분류한 뒤 동작을 결정합니다.
- LLM(OpenAI API)으로 생성한 답변, 음성 합성, 얼굴 인식, 약 정보를 위한 OCR.
- 메카넘 휠 베이스 위의 3D 프린팅 본체와 화면, 웹캠, 스피커.

## 나의 역할

로봇과 인프라 쪽을 맡았습니다.

- **SLAM과 Nav2:** 2D 라이다를 이용한 매핑과 위치 추정, 로봇이 정확하게 주행하도록 Nav2 DWB 로컬 컨트롤러 파라미터 튜닝.
- **ros2_control:** 베이스의 모터 제어.
- **엣지 서버 오프로딩:** 로봇과 서버에 Docker로 같은 ROS 2 환경을 구성하고 하나의 ROS 도메인 ID를 공유해, 무거운 AI 노드를 로봇 밖에서 실행할 수 있게 했습니다.
- **웹 모니터링 GUI:** GUI가 로봇 상태 메시지를 구독해 JSON 파일에 기록하고, Streamlit이 0.8초마다 그 파일을 읽어 로봇 상태에 맞게 페이지를 전환합니다.
- **Hailo-8 NPU:** 호환성, 양자화, 캘리브레이션 데이터셋 문제를 해결하며 NPU에서 모델을 실행해 보았습니다. 실제 배포는 하지 못했고, 추론은 서버에서 실행했습니다.

CAD, OCR, 음성 합성, 음성 인식은 담당하지 않았습니다.

## 결과

- 로봇이 실내 공간의 지도를 만들고, Nav2로 자율 주행하며, 음성 요청을 처음부터 끝까지 처리했습니다(아래 영상 참고).
- 시도했지만 배포하지 못한 것: NPU 추론, 비전 기반 동적 장애물 경로 예측, 답변을 위한 검색 증강 생성(RAG).
- 확인된 한계: 바퀴 미끄러짐으로 오도메트리 정확도가 떨어져 위치 추정에 영향을 주었고, 임베디드 컴퓨터의 연산 자원이 부족했습니다.

## 배운 점

- 로봇과 서버 사이에서 텍스트, 이미지, 음성을 같은 ROS 2 토픽으로 주고받으면 병목이 생겼습니다. 무엇을 어디서 실행할지는 중요한 설계 결정입니다.
- 임베디드 하드웨어의 실시간 제약이 거의 모든 선택에 영향을 주었습니다.
- 다음에는 동적 장애물 회피를 위해 Nav2에 비전 기반 인식을 더하고, 3D 라이다나 Visual SLAM을 시도해 보고 싶습니다.
