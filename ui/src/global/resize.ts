// offsetX is how much the cursor is outside of the dragged element
let offsetX;

const resizeStart = function (evt, mouseMoveHandler, mouseUpHandler, leftElement, direction = 'right') {
  offsetX = evt.x - leftElement.getBoundingClientRect().right;
  if (direction === 'left') {
    offsetX = leftElement.getBoundingClientRect().left - evt.x;
  }
  document.body.style.userSelect = 'none';
  document.addEventListener('mousemove', mouseMoveHandler);
  document.addEventListener('mouseup', (evt2) => {
    mouseUpHandler(evt2);
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.body.style.userSelect = 'auto';
  }, { once: true });
};

const computeNewWidths = function (evt, leftElement, rightElement: any | null = null, direction = 'right') {
  const leftRect = leftElement.getBoundingClientRect();
  let leftX = leftRect.left;
  let mouseX = evt.x;
  if (direction === 'left') {
    if (rightElement) {
      console.warn('If direction is left, there should not be a rightElement.');
    }
    // when the drag bar is on the left,
    // compute as if the mouse is on the right, and the left edge is the mouse
    [leftX, mouseX] = [mouseX, leftRect.right];
  }
  const newLeftWidth = (mouseX - leftX) - offsetX;
  let rightRect;
  let rightX = 0;
  let widthBetween = 0;
  if (rightElement) {
    rightRect = rightElement.getBoundingClientRect();
    rightX = rightRect.right;
    widthBetween = rightRect.left - leftRect.right;
  }
  // get width from left of current block to the right of the next block, ignoring spacer
  const totalWidth = rightElement ? rightX - leftX - widthBetween : newLeftWidth;
  const newRightWidth = totalWidth - newLeftWidth;
  return {
    newLeftWidth,
    newRightWidth,
    totalWidth,
  };
};

export default {
  resizeStart,
  computeNewWidths,
};
