const CORNER_LENGTH = 144;

// Clockwise from the top center, lengths in px.
const EDGE_PROGRESS_PARTS = [
  { name: 'topRightEdgeFilledWidth', length: 107 },
  { name: 'topRightCornerPercent', length: CORNER_LENGTH, isCorner: true },
  { name: 'rightEdgeFilledHeight', length: 286 },
  { name: 'bottomRightCornerPercent', length: CORNER_LENGTH, isCorner: true },
  { name: 'bottomEdgeEmptyWidth', length: 214, isEmptyLength: true },
  { name: 'bottomLeftCornerPercent', length: CORNER_LENGTH, isCorner: true },
  { name: 'leftEdgeEmptyHeight', length: 286, isEmptyLength: true },
  { name: 'topLeftCornerPercent', length: CORNER_LENGTH, isCorner: true },
  { name: 'topLeftEdgeFilledWidth', length: 107 }
];
const EDGE_PROGRESS_LENGTH = 1576;

// A corner arc spans 98 degrees: 4 hidden ones on each side of the visible 90.
function getCornerPercent(filledRatio) {
  if (filledRatio === 0 || filledRatio === 1) {
    return filledRatio * 100;
  }
  return Math.round((4 + 90 * filledRatio) * 100 / 98);
}

export function getEdgeProgressValues(percent) {
  const edgeProgressValues = {};
  let remainingLength = EDGE_PROGRESS_LENGTH * percent / 100;
  EDGE_PROGRESS_PARTS.forEach(function (part) {
    const filledLength = Math.max(0, Math.min(remainingLength, part.length));
    remainingLength -= part.length;
    if (part.isCorner) {
      edgeProgressValues[part.name] = getCornerPercent(filledLength / part.length);
    }
    else {
      edgeProgressValues[part.name] = Math.round(part.isEmptyLength ? part.length - filledLength : filledLength);
    }
  });
  return edgeProgressValues;
}
