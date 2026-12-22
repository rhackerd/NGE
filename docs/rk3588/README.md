# Orange Pi 5 Plus for kernel and driver work: the short version

Open [`index.html`](index.html) in a browser for the interactive map, or go straight to the [research paper](kernel.html). Everything works offline.

## Main findings

The Orange Pi 5 Plus is built around Rockchip's RK3588: four Cortex-A76 cores, four Cortex-A55 cores and dozens of devices in one chip.

1. **Every device needs four things first:** power, a clock, a released reset and the right pins. Touching a device that is off can freeze the CPU.
2. **Many devices are standard designs.** Serial (16550), interrupts (GICv3), eMMC (SDHCI), USB (xHCI, EHCI) and NVMe have public documents.
3. **Display is the hardest.** The VOP2 engine and HDMI PHY are specific to Rockchip. No firmware call hands you a framebuffer like on a Pi.
4. **Devices do not see the CPU cache.** Every DMA driver must clean, invalidate or map memory uncached.
5. **Firmware stays in charge of some things.** Starting cores goes through PSCI. CPU, GPU and SD card clocks go through SCMI.
6. **Control registers use a write mask.** Bits 31:16 select which of bits 15:0 change.

## Numbers you need first

| Item | Value |
|---|---|
| Debug serial (UART2) | 0xFEB50000, 1500000 8n1, transmit at 0x00, status at 0x14 (bit 5 = ready) |
| Safe load address | 0x02000000. Below 0x100000 is locked by firmware |
| Entry state | EL2, MMU off, device tree address in `x0` |
| Interrupt controller | GICv3: distributor 0xFE600000, redistributors 0xFE680000 |
| Timer | 24 MHz, interrupt 27 (virtual) |
| Core numbers | MPIDR 0x000 to 0x300 are A55, 0x400 to 0x700 are A76 |
| Clocks and resets | 0xFD7C0000, gates from +0x800, resets from +0xA00 |
| Power domains | 0xFD8D8000 |
| Pin functions | 0xFD5F0000 |
| Blue LED | GPIO3_A6, high = on |

## Detailed pages

| Page | Contents | Interactive part |
|---|---|---|
| [`kernel.html`](kernel.html) | **The paper:** how devices connect, device catalogue, board chips, differences from the Pi 4 | Device filter, serial troubleshooter |
| [`kernel-boot.html`](kernel-boot.html) | Entry state, load address, Image header, first output | |
| [`kernel-memory.html`](kernel-memory.html) | Address map, RAM banks, cache and DMA rules | |
| [`kernel-interrupts.html`](kernel-interrupts.html) | GICv3, timer, starting all cores | Interrupt path |
| [`kernel-drivers.html`](kernel-drivers.html) | Clocks, resets, power, pins, GPIO, SCMI, SD card, display | |
| [`workbench.html`](workbench.html) | Exact registers for 22 devices and every pin | Device, pin, address and crash lookup |

### How the big blocks work, with code

| Page | Contents | Interactive part |
|---|---|---|
| [`vop2.html`](vop2.html) | Windows, layers, timing, shadow registers, page flips | Move windows and read the register values |
| [`hdmi.html`](hdmi.html) | Hot plug, EDID, PHY start-up, first picture | Pixel encoder |
| [`gpu-inside.html`](gpu-inside.html) | Tiles, firmware, address spaces, queues, first GPU program | Tile renderer, queue stepper, instruction builder |
| [`npu-inside.html`](npu-inside.html) | Pipeline, command lists, IOMMU | Convolution, list entry builder |
| [`nvme.html`](nvme.html) | PCIe link, address windows, complete NVMe driver | Queue stepper |
| [`i2c.html`](i2c.html) | The bus bit by bit, reading the clock chip | Signal viewer, speed calculator |

All code on these pages compiles. The NVMe driver was also run in QEMU. The rest has only been tested in parts on a PC.

Background, mostly from the Linux side: [board and pins](board.html), [boot chain](boot.html), [CPU](cpu-memory.html), [GPU](gpu.html), [NPU](npu.html), [video](media.html), [setup](software.html), [sources](sources.html).

Researched December 2026 from the Linux, U-Boot and Trusted Firmware source code. Nothing has been run on a real board.
