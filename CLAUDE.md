# Project memory

Loaded at the start of every Claude Code session in this repo. Keep it short and
current: when a decision is made or a project changes direction, update it here.

## Hard rule: rayvuk and rvk are written by the user

Claude must not write a single file or line of code into rayvuk or rvk. That
includes headers, fixes, build files and docs, and pushing to their repo.
Claude's role there is design: discuss, answer questions, review, and point out
bugs for the user to fix.

## Project family

| Project | Role | Comparable to |
| :-- | :-- | :-- |
| **NGE** (this repo) | Nova Graphics Engine: low-level Vulkan wrapper plus a high-level library on top | - |
| **rvk** | Low-level Vulkan layer | rlgl, but Vulkan |
| **rayvuk** | High-level API for prototyping, optimized for Vulkan | raylib |

rayvuk and rvk do not live in this repo.

### rayvuk design intent

- It is made only for prototyping.
- The internals are meant to be read and rewritten: a user opens a function, sees how
  it works, and writes their own version of it, going lower level only where needed.
- It is NOT about extracting modules into separate files. rayvuk is just `rayvuk.h`,
  so taking a system out would mean copying the whole library.
- Ideally a user's own function replaces rayvuk's at link time (weak symbols;
  proposed, not confirmed).

### Code rules (user's decisions, 2027-01-02)

- No hidden functions. Every function is public.
- Aim for at most 10 lines per function, or at least very clean. Anyone should
  understand a function by itself, without chasing unknown helpers.
- Comment both what the code does and why.
- Structs are open, so users can take the internals that were already built.
- Systems (shapes, text, textures...) must not call or depend on each other.

### API conventions (user's decisions, updated 2027-01-02)

- No globals, ever, in rayvuk or rvk. Simple calls take the app or module they use.
- rayvuk sits on top of rvk. Use one naming style for both;
  proposed: `rvCreateApp` (rayvuk), `rvkCreateDevice` (rvk).
- Small objects (buffers, textures, pipelines) have only `create` and `destroy`.
- Lifecycle of big objects (app, device, swapchain):
  - `build()` runs `create()` then `init()` and checks that both worked.
    `create()` allocates and prepares; `init()` fills it and does the real work,
    such as making the VkDevice.
  - `destroy()` runs `teardown()` and `deinit()` (order still to be confirmed).
- State lives in open, nested, grouped structs, e.g. `app.device.swapchain.images`.
  Each layer adds its own on top of the one below, so a program can edit any layer
  directly. Users may edit anything, even if it breaks; only warn them.
- `device` is only a group: `app.device.physical`, `app.device.logical`,
  `app.device.swapchain` (decided: swapchain stays inside the group).
- The raw Vulkan handle in a wrapper struct is always called `handle` (was
  `literal`), e.g. `app.device.logical.handle` is the `VkDevice`.

### Bindless (decided 2026-12-31: Vulkan 1.3 plus bindless)

- Minimum: Vulkan 1.3 plus descriptor indexing. 1.3 does NOT guarantee descriptor
  indexing, so check the features separately. Mesa's hasvk (Intel Gen7/8) can report
  1.3 without it.
- Use core descriptor indexing, not VK_EXT_descriptor_buffer (being replaced) or
  VK_EXT_descriptor_heap (Feb 2026, too new). Modules only see a texture index, so
  rvk can move to heaps later.
- Proposed: one global descriptor set owned by rvk (sampled images, samplers,
  storage images) and one shared pipeline layout. Buffers go by device address in
  push constants, never through descriptors.
- User wants the bindless part open too, so custom systems can add their own sets
  next to it. Proposed: set 0 is always rvk's global set, sets 1-3 are free for the
  user. Every layout keeps the same set 0 and the same push constant range, so set 0
  stays bound across pipelines.
- User systems may use descriptor buffers or heaps later, but only in their own
  pipelines: neither can share a pipeline with set 0, and heaps unbind all sets.
  rvk therefore needs a "rebind the global set" call, and `logical` config must
  accept extra extensions and features.
- Features to check: runtimeDescriptorArray, descriptorBindingPartiallyBound,
  descriptorBindingSampledImageUpdateAfterBind,
  descriptorBindingUpdateUnusedWhilePending,
  shaderSampledImageArrayNonUniformIndexing (plus the storage image equivalents
  if storage images are in the set).

### Where things stand (checked 2026-12-31)

- rayvuk: https://git.rhacker.site/rhacker/rayvuk (Forgejo, public). C, Apache-2.0,
  with parts based on raylib.h (zlib, see its `licenses/raylib.txt`). Just started:
  only the beginning of `src/rayvuk.h` exists (version, `RVAPI`, `RV_*` allocator
  macros) and the Makefile has no rules yet.
- rvk: will live inside the rayvuk repo for now (decided 2026-12-31). No code yet.
- Cloud sessions need `git.rhacker.site` in the environment's allowed hosts.

### Not recorded yet

- License: may change from Apache-2.0 to zlib or MIT. The user will decide later.
- How NGE relates to them (shared code, predecessor, or separate)

## Working in NGE

- Builds: `xmake.lua` is the newer build; the CMake files are still present.
- Shaders: Slang, compiled to SPIR-V with `shader.sh`.
- Library code is in `root/core`, the example app in `root/app`.
- `FileFlags.md`: source files carry state tags (`#legacy`, `#modernizing`,
  `#modern`, `#managed`). Do not add functionality while modernizing a file.
- `goals.md`: vision, non-goals and next steps.
