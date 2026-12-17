---
title: Self-Driving Robocar
summary: A small mecanum-wheel car that follows lanes with OpenCV, reads signs and traffic lights with YOLOv5 on a Raspberry Pi 5, and parks itself, built for an autonomous-driving competition.
category: personal-academic
org: SeSAC [Intel] Smart AI master, Seoul
period: Sep – Oct 2025
team: Team project · 3 people (Team Pythoncide)
order: 3
tags: [ROS 2, OpenCV, YOLOv5, ONNX, FSM, Raspberry Pi 5]
cover: ../../assets/projects/robocar.jpg
coverAlt: A small black mecanum-wheel robot car driving on a miniature road track with crosswalks, a traffic light and green islands.
youtube:
  - id: 8HOH6HJ6HD4
    title: Self-driving robocar test drive
links:
  - label: Code (team repository)
    url: https://github.com/pythoncide/autodrive
---

## Problem

The competition track had lanes, crosswalks, arrows painted on the road, intersection signs, a traffic light and a parking zone. The car had to drive the whole track on its own, with no wired or wireless link to us during the run. It also had to show its state on LEDs: green while driving, red while stopped, yellow blinking for the direction it would turn.

## System overview

Everything ran on the car's Raspberry Pi 5 under ROS 2 Humble. A camera node published images to two parallel stages, lane detection and object detection. A driving node combined their outputs with finite state machines and sent velocity commands to the wheel controller, LEDs and LCD.

![Architecture diagram: on the Raspberry Pi 5, a camera node feeds lane detection (OpenCV) and object detection (YOLOv5s, ONNX); both feed the self-driving node (FSM and P-control), which commands the mecanum wheel controller, LEDs and LCD. A start button triggers the run.](../../assets/diagrams/robocar.svg)

## My role

All three of us worked together on every part: lane detection, object detection, the driving logic, and LED/GPIO control. One teammate made all the commits to the shared repository.

## Approach

- **Lane detection (OpenCV):** convert each frame from RGB to LAB, which handles lighting changes better, and threshold the lane colour. Clean the mask with erosion and dilation. Find the largest contour in several regions of interest in the lower image, each weighted by distance, and take a weighted average of their centres as the lane centre.
- **Steering:** proportional control on the lane centre's offset from a reference pixel (`angular_z = -k · error`, k = 0.003). An exponential moving average smooths the lane position against noise.
- **Object detection:** YOLOv5s trained on 7 classes (crosswalk, red, yellow and green lights, parking, right, straight), labelled in Roboflow; 120 epochs at 640 × 640.
- **Making it real-time:** YOLOv5s was too slow on the Pi. YOLOv5n was a little faster but lost too much accuracy. Converting YOLOv5s to ONNX for CPU inference brought detection close to real time.
- **Driving logic:** finite state machines for crosswalks, traffic lights, right turns and parking. Counters require a detection to persist over several frames before the state changes, so one-frame glitches don't cause sudden moves.

## Results

- The car completed test drives on the track (video below).
- Limitation: detection still skipped frames at higher speeds. Our next step would have been running YOLO on every *n*th frame.

## What I learned

- In ROS 2, node timing and queue sizes affected stability as much as the algorithms did.
- Converting the model and tuning the runtime helped more than choosing a smaller model.
- Small hardware details, like LED blink timing and controller response, visibly changed how well the car drove.
