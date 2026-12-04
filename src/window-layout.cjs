'use strict';

// Electron's work area is in device-independent pixels and excludes taskbars,
// menu bars and docks, including on displays with non-zero/negative origins.
function initialBounds(workArea, { width = 1240, height = 900, minWidth = 440, minHeight = 400 } = {}) {
  const areaWidth = Math.max(1, Math.floor(workArea.width));
  const areaHeight = Math.max(1, Math.floor(workArea.height));
  const availableWidth = Math.max(1, Math.floor(areaWidth * 0.88));
  const availableHeight = Math.max(1, Math.floor(areaHeight * 0.86));
  const scale = Math.min(1, availableWidth / width, availableHeight / height);
  const fittedWidth = Math.max(1, Math.floor(width * scale));
  const fittedHeight = Math.max(1, Math.floor(height * scale));
  return {
    width: fittedWidth, height: fittedHeight,
    x: Math.floor(workArea.x + (areaWidth - fittedWidth) / 2),
    y: Math.floor(workArea.y + (areaHeight - fittedHeight) / 2),
    minWidth: Math.min(minWidth, fittedWidth), minHeight: Math.min(minHeight, fittedHeight)
  };
}

module.exports = { initialBounds };
