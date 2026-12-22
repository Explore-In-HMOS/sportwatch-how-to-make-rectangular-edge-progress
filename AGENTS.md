# How To Make Rectangular Edge Progress

SportWatch codelab that shows progress along the edge of a rectangular screen with rounded corners, without Canvas. One page; the crown changes the value from 0 to 100. On a round screen the same build shows a single arc. Part of the [Explore-In-HMOS sample catalog](https://github.com/Explore-In-HMOS/hmos-index).

## Project

| | |
|---|---|
| Platform | SportWatch, `deviceType: ["liteWearable"]` in `entry/src/main/config.json` |
| Language | JavaScript with HML and CSS (lite JS framework, FA model). Not ArkTS: there is no `.ets` code and no `module.json5` |
| SDK | HarmonyOS 6.1.1(24), target and compatible (`build-profile.json5`) |
| System modules | `@system.device` (`getInfo`), plus the built-in `progress` and `slider` components |
| Permissions | None |
| Devices | Tested on Fit 5 per the README; GT 7, GT 7 Pro, Fit 5 Pro and D3 are supported by screen size but not tested on a watch |
| Screens | 408x480 rectangular, 466x466 round |

## Layout

| Path | Role |
|---|---|
| `entry/src/main/config.json` | Bundle name, device type, ability, page list |
| `entry/src/main/js/MainAbility/common/rectangular-edge-progress.js` | `getEdgeProgressValues(percent)`: size of every edge and corner part |
| `entry/src/main/js/MainAbility/pages/index/index.js` | Screen detection, crown focus, `setPercent()`, writes changed values |
| `entry/src/main/js/MainAbility/pages/index/index.hml` | Hidden slider and cover, round arc, rectangular parts, label |
| `entry/src/main/js/MainAbility/pages/index/index.css` | Fixed positions for 466x466 and 408x480 |
| `tests/rectangular-edge-progress.test.mjs` | Node test of the fill calculation |

## How the progress works

- The rectangle has nine parts in clockwise order from the top center (`EDGE_PROGRESS_PARTS`): five straight pieces made of `div` and four corner arcs. Their lengths add up to `EDGE_PROGRESS_LENGTH` (1576); update it when a part changes.
- The bottom and left edges fill against their layout direction, so the code shrinks an empty cover over a filled bar (`isEmptyLength`).
- Corner arcs span 98 degrees: 4 hidden degrees on each side push the round ends outside the box. `getCornerPercent` corrects for this and must match `total-angle` in the CSS.
- A square window counts as round. Do not switch to `screenShape`: it is not reliable, as the code comment says.
- `showPercent` writes only values that changed, because every write redraws a component. The test checks that one step changes at most three parts.
- Crown input comes from a `slider` hidden under a black `div`. It gets focus with `rotation({ focus: true })` 100 ms after `onShow`, when it is mounted.
- Use `setPercent(value)` from code; it also moves the slider. Other screen sizes need new values in both the CSS and the JS file.

## Build and run

1. Open the repository root in DevEco Studio 6.1.1 or later and let it sync.
2. Signing: `signingConfigs` in `build-profile.json5` is empty. Set it up under File > Project Structure > Signing Configs before installing on a watch.
3. Build: Build > Build Hap(s), or `hvigorw assembleHap --mode module -p product=default` with the DevEco command line tools.
4. Runs in the Previewer or on a SportWatch. Crown input needs a watch with a rotating crown. Setup: [Previewer and emulator](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#4-previewer-and-emulator), [Run on a SportWatch](https://github.com/Explore-In-HMOS/hmos-index/blob/main/docs/GETTING_STARTED.md#6-run-on-a-sportwatch).

## Conventions

- Lite JS only: `@system.*` modules and HML components, no `@kit.*` imports, no ArkUI components.
- Run `node tests/rectangular-edge-progress.test.mjs` after changing the calculation; it needs no dependencies.
- Write "SportWatch" in this repo, not "Lite Wearable". Keep `liteWearable` in `config.json` and `lite_wearable` in the bundle name: they are identifiers.
- Write "HarmonyOS", never "HarmonyOS NEXT" or "Harmony OS".
- The first line of text in `README.md` is the catalog index note; keep it first. README titles use "How To ..." with every word capitalized.
- Never commit signing material (`*.p12`, `*.cer`, `*.p7b`).
- License: MIT, `Copyright (c) <year> Explore-In-HMOS`.
