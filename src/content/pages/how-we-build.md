---
title: "The process is part of the product."
description: "Specifications before implementation. Tests before confidence. NeoRU is developed with explicit review gates; every change is reviewed and recorded."
eyebrow: "How we build"
---

## Specify the contract

The architecture RFC and the M1 interface-specification milestone are complete. They establish the intended architecture and interfaces before implementation. The RFC also covers virtual-radio and ISAC extensions and the development plan; an extension in the design is not a completed product feature.

## Write the tests

The development process is test-first. Unit tests and the deterministic virtual radio provide ways to check behaviour without treating a successful demonstration as sufficient evidence.

## Implement within the gates

Development operates under strict human-approved gates. Internal engineering tooling assists the work; human approval governs what moves forward.

## Run the automated checks

The isolated development environment and CI gates are complete. Checks include unit tests, AddressSanitizer (ASan), UndefinedBehaviorSanitizer (UBSan), ThreadSanitizer (TSan) and an AArch64 build under emulation.

Passing a CI check establishes what that check covers. It does not establish real-time behaviour or hardware performance.

## Check the concurrency boundary

Verification of the configuration hand-off is complete as a Phase 1 component. GenMC checked this lock-free component under two memory models, and deliberately injected defects had to be caught. The model names and public verification report are pending release.

This work is confined to the configuration hand-off between the control process and data plane. It is not a claim that all concurrency or the entire system has been formally verified.

## Measure before comparing

The baseline measurement method and NeoRU's B0 measurement of the ProtO-RU reference stack are complete. First Level-3 null-radio runs are done; acceptance is in progress. Radio-bench validation remains planned. Any future NeoRU O-RU comparison must use the same conditions as the reference.
