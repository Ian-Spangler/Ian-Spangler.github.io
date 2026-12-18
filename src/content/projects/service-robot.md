---
title: SLAM-Based Voice-Interactive Service Robot (Medi-Buddy)
summary: An indoor guide robot for hospitals that navigates with SLAM and Nav2 and answers patients by voice. Compute-heavy AI runs on an edge server.
category: personal-academic
org: SeSAC [Intel] Smart AI master, Seoul
period: Nov – Dec 2025
team: Team project · 6 people
order: 2
tags: [ROS 2, SLAM, Nav2, ros2_control, Docker, Streamlit]
cover: ../../assets/projects/medi-buddy.jpg
coverAlt: The Medi-Buddy robot, a white 3D-printed body on a black mecanum-wheel base, with a LiDAR on top, a webcam, a screen showing a simple face, and a speaker.
gallery:
  - src: ../../assets/projects/medi-buddy-cad.png
    alt: CAD render of the Medi-Buddy robot body from the front and back.
    caption: CAD of the robot body (designed by a teammate)
youtube:
  - id: SJN8LofmymE
    title: Medi-Buddy driving
    vertical: true
  - id: tzHpXOOdQ9A
    title: Medi-Buddy user interface
links:
  - label: Robot code (my branch of the team repository)
    url: https://github.com/Baby-Pup/Medi-Buddy/tree/ian
---

## Problem

Hospitals are hard to navigate, and touch-screen kiosks are hard for many elderly patients to use. We built a robot that guides patients through a hospital and answers their questions by voice.

## System overview

![Architecture diagram: the robot runs sensors (2D LiDAR, webcam, microphone), SLAM, Nav2 and ros2_control for the mecanum base. It exchanges ROS 2 topics (audio, images, text, robot state) with an edge server, both in Docker on one ROS domain. The server runs speech-to-text (Whisper), intent classification (BERT), an LLM (OpenAI API), text-to-speech, face recognition and OCR. A Streamlit web GUI shows the robot state.](../../assets/diagrams/service-robot.svg)

## What the team built

- 2D LiDAR SLAM mapping, with destinations labelled on the map, and Nav2 navigation.
- A voice pipeline: the robot records speech and publishes it, and the server transcribes it with Whisper and classifies the intent with a BERT model before choosing an action.
- Answers generated with an LLM (OpenAI API), text-to-speech, face recognition, and OCR for medicine information.
- A 3D-printed body on a mecanum-wheel base, with a screen, webcam and speaker.

## My role

I worked on the robot and infrastructure side:

- **SLAM and Nav2:** mapping and localisation with the 2D LiDAR, and tuning the Nav2 DWB local controller so the robot drove accurately.
- **ros2_control:** motor control of the base.
- **Edge-server offloading:** the same ROS 2 environment in Docker on the robot and the server, sharing one ROS domain ID, so heavy AI nodes could run off the robot.
- **Web monitoring GUI:** the GUI subscribes to robot state messages and writes them to a JSON file. Streamlit reads that file every 0.8 s and switches pages to match the robot's state.
- **Hailo-8 NPU:** I tried to run a model on the NPU, working through compatibility, quantisation and calibration datasets. We did not deploy it, and ran inference on the server instead.

I did not work on the CAD, OCR, text-to-speech or speech-to-text.

## Results

- The robot mapped an indoor space, drove autonomously with Nav2, and handled spoken requests end to end (see the videos below).
- Tried but not deployed: on-NPU inference, vision-based prediction of moving obstacles' paths, and retrieval-augmented generation (RAG) for the answers.
- Limits we saw: wheel slip reduced odometry accuracy, which hurt localisation, and the embedded computer was short of compute.

## What I learned

- Sending text, images and audio over the same ROS 2 topics between robot and server created bottlenecks. Deciding what runs where is a real design decision.
- Real-time limits on embedded hardware shaped almost every choice we made.
- Next time, I would add vision-based perception to Nav2 for avoiding moving obstacles, and try 3D LiDAR or visual SLAM.
