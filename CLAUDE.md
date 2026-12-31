# Project memory

Loaded at the start of every Claude Code session in this repo. Keep it short and
current: when a decision is made or a project changes direction, update it here.

## Project family

| Project | Role | Comparable to |
| :-- | :-- | :-- |
| **NGE** (this repo) | Nova Graphics Engine: low-level Vulkan wrapper plus a high-level library on top | - |
| **rvk** | Low-level Vulkan layer | rlgl, but Vulkan |
| **rayvuk** | High-level API for prototyping, optimized for Vulkan | raylib |

rayvuk and rvk do not live in this repo.

### rayvuk design intent

- It is made only for prototyping.
- Its systems must be liftable: a user can take one out, turn it into a custom
  subsystem, go lower level, and optimize only the parts that need it.
- So avoid hidden coupling between systems when designing for it.

### Where things stand (checked 2026-12-31)

- rayvuk: https://git.rhacker.site/rhacker/rayvuk (Forgejo, public). C, Apache-2.0,
  with parts based on raylib.h (zlib, see its `licenses/raylib.txt`). Just started:
  only the beginning of `src/rayvuk.h` exists (version, `RVAPI`, `RV_*` allocator
  macros) and the Makefile has no rules yet.
- rvk: no public repo found on that server.
- Cloud sessions need `git.rhacker.site` in the environment's allowed hosts.

### Not recorded yet

- Where rvk will live (inside rayvuk, like rlgl in raylib, or its own repo)
- How NGE relates to them (shared code, predecessor, or separate)

## Working in NGE

- Builds: `xmake.lua` is the newer build; the CMake files are still present.
- Shaders: Slang, compiled to SPIR-V with `shader.sh`.
- Library code is in `root/core`, the example app in `root/app`.
- `FileFlags.md`: source files carry state tags (`#legacy`, `#modernizing`,
  `#modern`, `#managed`). Do not add functionality while modernizing a file.
- `goals.md`: vision, non-goals and next steps.
