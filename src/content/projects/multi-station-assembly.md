---
title: Autonomous Multi-Station Assembly with a Mobile-Base Humanoid Robot
summary: A mobile-base humanoid robot doing pick-and-place across three workstations and tool use with a dexterous hand, fully autonomously, on real hardware.
category: workplace
org: A*STAR ARTC (internship)
period: Jun – Dec 2026
order: 1
tags: [ROS 2, MoveIt 2, Nav2 / SLAM, ACT, SAM 3, Teleoperation]
cover: ../../assets/projects/assembly-setup.jpg
coverAlt: A white humanoid robot with a dexterous hand on one arm and a parallel gripper on the other, standing between three pegboard workstations holding black part fixtures and a power tool.
video:
  src: /media/teleoperation.mp4
  poster: ../../assets/projects/teleoperation-poster.jpg
  caption: Me collecting demonstration data with full-scale exoskeleton teleoperation. No sound.
---

*This was internship work, so I describe it in general terms only.*

## Problem

Make a mobile-base humanoid robot complete a multi-station assembly task on its own: pick and place parts across three workstations, and use a tool with a dexterous hand, on the real robot rather than in simulation.

## System overview

- **Robot software:** a ROS 2 stack covering the robot's drivers, URDF model, MoveIt 2 motion planning, and navigation and SLAM for the mobile base.
- **Perception and manipulation:** learned ACT (Action Chunking with Transformers) policies for each pick-and-place step.
- **Deployment:** policy inference ran on an off-board server. A policy client on the robot received its outputs.

## My role

- Built the ROS 2 software stack: drivers, URDF model, MoveIt 2 planning, and navigation and SLAM for the mobile base.
- Moved perception and manipulation from fiducial markers with motion planning, to SAM 3 segmentation, to learned ACT policies.
- Adapted a full-scale exoskeleton teleoperation system and collected **1,000+ demonstration episodes**.
- Preprocessed the training data and added temporal ensembling at inference.
- Set up inference on an external server, with a client on the robot.
- Designed and 3D-printed gripper extensions.

## Approach

1. **Scripted baseline.** Fiducial markers gave object poses, and MoveIt 2 planned collision-free arm motion around a scene model that included the held object. Trajectories with joint-space discontinuities were rejected before execution.
2. **Segmentation.** I replaced the markers with SAM 3 object segmentation.
3. **Learned policies.** I trained ACT policies for each pick-and-place step from exoskeleton teleoperation demonstrations. Data preprocessing gave about a 3× gain in success rate, and temporal ensembling made the executed actions more stable.
4. **Hardware fix.** Some workpieces were too wide for the stock gripper. I designed and 3D-printed extensions that widen its opening.
5. **Force-aware learning.** I reviewed recent force- and tactile-aware VLA and ACT work (ForceVLA, Tactile-VLA, ViTacFormer) and implemented selected ideas in the project's learning pipeline.

## Results

- **Over 90% success** on the full autonomous assembly task on the real robot.
- ACT pick-and-place: **90% success at trained positions** and **about 80% at unseen positions**.
- About **3× higher success rate** from data preprocessing.
