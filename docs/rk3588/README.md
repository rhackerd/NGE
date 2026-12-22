# RK3588 and the Orange Pi 5 Plus: the short version

Open [`index.html`](index.html) in a browser for the interactive map. It works offline, straight from the folder.

## What it is

The Orange Pi 5 Plus is a small computer built around Rockchip's RK3588. One chip holds the CPU, GPU, AI accelerator, video engines and I/O. They all share the same RAM.

| Part | What you get |
|---|---|
| CPU | 4× Cortex-A76 up to 2.4 GHz (cpu4–7) and 4× Cortex-A55 up to 1.8 GHz (cpu0–3), 3 MB shared L3 |
| GPU | Mali-G610, 4 cores, up to 1 GHz, Vulkan 1.4 with Mesa |
| NPU | 3 cores, 6 TOPS at INT8 |
| Memory | 4 to 32 GB LPDDR4X, 33.8 GB/s theoretical, shared by everything |
| Storage | NVMe (PCIe 3.0 x4), eMMC socket, microSD, SPI flash for the bootloader |
| Video | 2× HDMI out, 1× HDMI in, USB-C with DisplayPort wiring |
| Network | 2× 2.5G Ethernet, no built-in Wi-Fi (M.2 E-key slot) |
| Power | 5 V / 4 A over USB-C, about 3 to 10 W in use |

## Five things to remember

1. **Memory bandwidth is the usual limit**, not compute. Avoid copies.
2. **Big and small cores differ by about 2.6 times** at full speed. Pin heavy threads to cpu4–7.
3. **The GPU renders in tiles.** Clear on load, discard depth, and keep render passes long.
4. **The kernel decides what works.** Vendor 6.1 supports the most hardware. Mainline has the open GPU driver, but I found no video encoder in it.
5. **You cannot brick it with software.** MaskROM recovery is built into the chip.

## Nova on this board

Nova always enables `VK_EXT_descriptor_buffer`. On this GPU, Mesa supports that only in 27.0-devel, not in the stable 26.3.3. Build Mesa from its main branch or add a fallback to descriptor sets. Details in [`gpu.html`](gpu.html).

## Detailed pages

| Page | Contents | Interactive part |
|---|---|---|
| [`board.html`](board.html) | Ports, controllers, GPIO | 40-pin header |
| [`boot.html`](boot.html) | Boot chain, flashing, recovery | Boot simulator |
| [`cpu-memory.html`](cpu-memory.html) | Clusters, caches, power, Arm C++ tips | Power and bandwidth calculators |
| [`gpu.html`](gpu.html) | Tile rendering, drivers, Nova checklist | Load/store calculator |
| [`npu.html`](npu.html) | RKNN, RKLLM, open driver | Model speed estimate |
| [`media.html`](media.html) | Codecs, display, HDMI capture | |
| [`software.html`](software.html) | Image choice, setup, tuning, four-week plan | Kernel chooser |
| [`sources.html`](sources.html) | Sources, open questions, glossary | |

Researched December 2026. None of the commands have been run on a real board.
