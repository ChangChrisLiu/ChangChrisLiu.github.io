---
layout: page
title: Research
permalink: /research/
description: Agentic robotics, VLA post-training, world-action models, real2sim2real transfer, and reliable manipulation systems.
nav: true
nav_order: 1
---

<div class="research-overview" markdown="1">
My research asks how robots can adapt to physical variation, recover from failures, and execute contact-rich manipulation reliably on physical hardware. Demonstrated in **robotic disassembly**, these tasks involve diverse product geometries, sequential prerequisites, and millimeter-level precision.

This work spans **agentic robotics**, VLA post-training from human corrections, **world-action models**, self-improving frontier-model control, **real2sim2real** transfer, and the real-robot data and hardware infrastructure needed to evaluate policies rigorously.

</div>

## Selected projects

{% include research_projects.liquid %}

## Tools for robot learning

I built and open-sourced a [dual-joystick teleoperation and data collection platform](https://github.com/ChangChrisLiu/DataCollection) for UR5e manipulation. It connects UR5e control over ZMQ, dual-camera capture, phase-labeled recording, and dataset export for OpenVLA, OpenVLA-OFT, and openpi workflows. I also developed dataset annotation software and a separate GELLO teleoperation system.

These tools support the full experimental workflow: collect demonstrations, train policies, deploy them on the robot, record failures, and gather human corrections.

Public dataset releases are available on my [Hugging Face profile](https://huggingface.co/{{ site.data.socials.huggingface_username }}).

## Ongoing directions & collaborations

In recent work, I led [**STARS\***]({{ '/publications/#liu2026stars' | relative_url }}) (staged agentic disassembly using RGB-only frontier-model control, audited online/offline recursive self-improvement, and single-demonstration code skills — reaching start poses in 100% of source-board and 63.5% of unseen-board trials with 80% less time and 72% fewer tokens than direct control) and am developing an agentic **real2sim2real** pipeline that reconstructs 3D scenes from video demonstrations in Isaac Sim / MuJoCo, scales data via trajectory generation and automated rollout sampling, and transfers policies sim-to-real for rapid unseen-scene adaptation (alongside collaborating on [**DreamPipe**]({{ '/publications/#zhang2026dreampipe' | relative_url }}) for confined-space manipulation).

I also collaborate on [vision-torque fusion for contact-aware manipulation](https://arxiv.org/abs/2604.01414) (IROS 2026), [generative motion planning](https://arxiv.org/abs/2608.24026), [component segmentation for e-waste disassembly](https://arxiv.org/abs/2603.27441), and [large language models in remanufacturing](https://arxiv.org/abs/2608.04854). See the [publication list]({{ '/publications/' | relative_url }}) for all published papers and manuscripts under review.
