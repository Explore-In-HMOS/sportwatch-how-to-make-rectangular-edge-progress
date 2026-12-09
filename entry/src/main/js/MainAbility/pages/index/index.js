import device from '@system.device';
import { getEdgeProgressValues } from '../../common/rectangular-edge-progress.js';

export default {
  data: {
    screenWidth: 0,
    screenHeight: 0,
    isRoundScreen: false,
    percent: 0,
    sliderValue: 0,
    topRightEdgeFilledWidth: 0,
    topRightCornerPercent: 0,
    rightEdgeFilledHeight: 0,
    bottomRightCornerPercent: 0,
    bottomEdgeEmptyWidth: 214,
    bottomLeftCornerPercent: 0,
    leftEdgeEmptyHeight: 286,
    topLeftCornerPercent: 0,
    topLeftEdgeFilledWidth: 0
  },
  onInit() {
    const page = this;
    device.getInfo({
      success(deviceInfo) {
        // screenShape is not reliable, a round screen is a square window
        page.isRoundScreen = deviceInfo.windowWidth === deviceInfo.windowHeight;
        page.screenWidth = deviceInfo.windowWidth;
        page.screenHeight = deviceInfo.windowHeight;
      }
    });
  },
  onShow() {
    const page = this;
    // wait for the slider to mount
    setTimeout(function () {
      page.$refs.crownSlider.rotation({ focus: true });
    }, 100);
  },
  onCrownRotate(event) {
    this.showPercent(event.value);
  },
  // call this to set the value from code
  setPercent(percent) {
    this.sliderValue = percent;
    this.showPercent(percent);
  },
  showPercent(percent) {
    this.percent = percent;
    if (this.isRoundScreen) {
      return;
    }
    const edgeProgressValues = getEdgeProgressValues(percent);
    // write only what changed, every write redraws a component
    for (const name in edgeProgressValues) {
      if (this[name] !== edgeProgressValues[name]) {
        this[name] = edgeProgressValues[name];
      }
    }
  }
};
