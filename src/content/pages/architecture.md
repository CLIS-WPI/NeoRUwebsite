---
title: "Precision starts with structure."
description: "A control process, a real-time data plane and an explicitly checked hand-off. The conceptual architecture below shows Phase 1 complete, Phase 2 and Phase 3 in progress, and radio-bench validation still ahead."
eyebrow: "Architecture"
---

## A deliberately small real-time core

The architecture centres on a precise slot clock, an event ring, an executor and a core plan. These Phase 1 components are complete. The timing core records every late wake-up; deterministic real-time behaviour of the full integrated unit remains a measurement goal.

The host platform profile checks CPU isolation, NUMA locality, PCIe links and timers before startup.

## A bounded concurrency claim

The Rust control-process skeleton and configuration hand-off are complete as Phase 1 components. The hand-off between the control process and the data plane is the one lock-free component checked with GenMC under two memory models. Deliberately injected defects had to be detected. This is a claim about that component, not a proof of the entire O-RU.

## A radio without hardware

The BFP compression codec is complete and has been checked against the O-RAN CUS-plane specification and real DU traffic. The deterministic virtual radio is also complete, providing the basis for bit-exact testing without radio hardware.

These completed components do not imply a complete, integrated radio system.

## What is still being integrated

Phase 2 has built AF_XDP fronthaul and the slot table; the real-time virtual radio is in progress. First Level-3 null-radio runs are done; acceptance is in progress. Phase 3 (the signal chain) is in progress. Level 4 will move to the real radio bench for a comparison under the same conditions as the reference baseline.

GPU and FPGA acceleration, integrated sensing and communication (ISAC), massive MIMO and a dedicated hardware board are later work.

## Architecture detail pending

Exact process boundaries, interface names and plane ownership will be added from an approved public specification. The diagram is a high-level explanation, not an interface contract or a claim of current end-to-end interoperability.
