> **Note:** To access all shared projects, get information about environment setup, and view other guides, please visit [Explore-In-HMOS Index](https://github.com/Explore-In-HMOS/hmos-index).

# How To Make Rectangular Edge Progress

A SportWatch sample that shows progress along the edge of a rectangular screen. SportWatch devices have a circular `progress`, but nothing that follows a rectangle with rounded corners. This sample builds one without a canvas, and the crown changes the percentage.

The same build also runs on round watches, where a single `progress` arc is enough.

# Preview

<div>
  <img src='screenshots/rectangular.png' width='24%' />
  <img src='screenshots/round.png' width='24%' />
</div>

Frames from the DevEco Studio SportWatch previewer, masked to the screen shape. The straight edges were moved by 1 px for the rectangular frame, see Constraints.

# Use Cases

- Show the progress of a sync, download or file transfer without covering the content
- Use the same progress UI on rectangular and round watches
- Pick a value from 0 to 100 with the crown

# How It Works

- No canvas. A rectangular screen uses four `progress type="arc"` components for the corners and `div` parts for the edges. A round screen uses one arc.
- The screen counts as round when the window is square. `screenShape` is not used, because the previewer reported `rect` for a 466x466 circle.
- `getEdgeProgressValues(percent)` returns the size of each part of the rectangular progress. The page writes only the values that changed, so one crown step redraws at most three small components.
- Each corner arc is 4 degrees longer on both sides, so its round ends fall outside the box and get clipped.
- SportWatch devices have no raw crown event. A `slider` hidden under a black `div` takes the crown focus with `rotation({ focus: true })`, and its `change` event updates the progress.

# Usage

Turn the crown to change the value. To set it from code (0 to 100), which also moves the slider:

```js
this.setPercent(42);
```

# Technology

## Stack

- Language: JavaScript, HML, CSS
- Framework: JS UI, FA model
- API: `@system.device`, Progress, Slider
- Tools: DevEco Studio

## Tested Versions

- HarmonyOS SDK: 6.1.1(24), target and compatible
- DevEco Studio SportWatch previewer: 466x466, 408x480
- Fit 5. GT 7, GT 7 Pro, Fit 5 Pro and D3 have not been tested on a watch

## Supported Screens

| Screen | Watches |
|---|---|
| 408 x 480, rectangular | Fit 5, Fit 5 Pro, D3 |
| 466 x 466, round | GT 7, GT 7 Pro |

# Directory Structure

```
entry/src/main
├── config.json
├── js/MainAbility
│   ├── app.js
│   ├── common
│   │   └── rectangular-edge-progress.js       Size of each part
│   └── pages/index                            Demo page
└── resources
tests
└── rectangular-edge-progress.test.mjs         Fill tests
```

# Constraints and Restrictions

- Positions are fixed for the two screens above. Other sizes need their own values in `index.css` and `rectangular-edge-progress.js`.
- The corner radius fits a Fit 5. Fit 5 Pro and D3 have the same resolution, but their corners were not measured.
- The previewer draws arcs 1 px lower and further right than a Fit 5. Positions follow the watch, so the previewer shows a 1 px step at the top and left edges.
- The slider changed in steps of 5 in the previewer. A Fit 5 showed values that are not multiples of 5.
- The sample needs a watch whose crown rotates. Elsewhere, call `setPercent()`.
- Sign the app in DevEco Studio under **File > Project Structure > Signing Configs** before installing it on a watch.

# Documentation

- [Lite progress](https://github.com/openharmony/docs/blob/master/en/application-dev/reference/apis-arkui/arkui-js-lite/js-lite-components-basic-progress.md)
- [Lite slider](https://github.com/openharmony/docs/blob/master/en/application-dev/reference/apis-arkui/arkui-js-lite/js-lite-components-basic-slider.md)
- [@system.device](https://github.com/openharmony/docs/blob/master/en/application-dev/reference/apis-basic-services-kit/js-apis-system-device.md)

# License

**How To Make Rectangular Edge Progress** is distributed under the terms of the MIT License.
See the [LICENSE](./LICENSE) for more information.
