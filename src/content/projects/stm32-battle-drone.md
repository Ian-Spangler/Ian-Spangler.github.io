---
title: STM32 "Battle Drone" (EE2028 assignment)
summary: Real-time sensor monitoring and mode switching on an STM32L475 board in C, with interrupts and no blocking delays.
category: personal-academic
org: NUS EE2028 Microcontroller Programming and Interfacing
team: Pair project · 2 people
order: 4
tags: [C, STM32, Interrupts, UART]
links:
  - label: Code and write-up
    url: https://github.com/Ian-Spangler/The-Last-of-2028
---

## Problem

The course scenario: program an STM32L475VG Discovery board as a "battle drone". It had to monitor its onboard sensors and switch between standby and battle modes under real-time constraints, without blocking calls such as `HAL_Delay()`. All logging went over UART.

## Approach

- A non-blocking main loop that checks sensor thresholds, updates the LED and handles button input.
- SysTick and push-button (EXTI) interrupts. A 0.5 s window separates single presses (toggle a "radar" feature) from double presses (switch mode).
- The accelerometer detects flips or strong impacts and starts a 10-second "rescue" countdown.
- We set sensor thresholds and justified each one, for example 1.5 g on the accelerometer's Z axis and 45 °C as a battery-safe temperature.

## Results

The board met the core assignment goals. Two problems stayed unsolved by the deadline: the magnetometer and humidity sensor returned unrealistic values.
