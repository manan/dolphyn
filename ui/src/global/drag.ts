/* eslint-disable no-param-reassign */

// This module allows draggability with a cloned ghost element
let dragOffsetX;
let dragOffsetY;
let ghost;

const invisibleElement = document.createElement('img');
invisibleElement.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
invisibleElement.id = 'invisibleElement';
invisibleElement.style.position = 'absolute';
invisibleElement.style.top = '-1000px';
document.body.appendChild(invisibleElement);

const handleDragOverOnDocument = function (evt) {
  evt.preventDefault();
};

const createGhost = function (element) {
  if (document.getElementById('dragGhost')) {
    console.warn('Ghost already exists');
  }
  ghost = element.cloneNode(true);
  ghost.style.position = 'absolute';
  ghost.style.width = 'auto';
  ghost.style.opacity = '0.4';
  ghost.style.fontFamily = ['Inter', '-apple-system', 'Verdana'];
  ghost.id = 'dragGhost';
  ghost.style.zIndex = 2;
  ghost.removeAttribute('draggable');
  document.body.appendChild(ghost);
  ghost.querySelectorAll('.ghost-hide').forEach((e) => {
    e.remove();
  });
  return ghost;
};

const updateGhostPosition = function (evt, setBelowCursor) {
  // ghost.style.top = evt.clientY - dragOffsetY + 'px';
  if (setBelowCursor) {
    // ghost.style.top = evt.clientY + 5 + 'px';
    ghost.style.top = `${evt.clientY + 5}px`;
  } else {
    // ghost.style.top = evt.clientY - dragOffsetY + 'px';
    ghost.style.top = `${evt.clientY - dragOffsetY}px`;
  }
  // ghost.style.left = evt.clientX - dragOffsetX + 'px';
  ghost.style.left = `${evt.clientX - dragOffsetX}px`;
};

const removeGhost = function () {
  document.getElementById('dragGhost')?.remove();
};

const handleDrag = function (evt, setBelowCursor = true) {
  updateGhostPosition(evt, setBelowCursor);
};

const handleDragStart = function (evt, preventDropAnimation = true) {
  createGhost(evt.target);
  if (preventDropAnimation) {
    document.addEventListener('dragover', handleDragOverOnDocument);
  }
  // Get rid of default image by setting drag image to a single transparent pixel
  evt.dataTransfer.setDragImage(document.getElementById('invisibleElement'), 0, 0);
  evt.dataTransfer.dropEffect = 'move';
  evt.dataTransfer.effectAllowed = 'move';
  dragOffsetX = evt.layerX;
  dragOffsetY = evt.layerY;
};

const handleDragEnd = function () {
  document.removeEventListener('dragover', handleDragOverOnDocument);
  removeGhost();
};

export default {
  handleDrag,
  handleDragStart,
  handleDragEnd,
};
