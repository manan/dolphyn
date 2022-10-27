// export const adjustScrollCore = (pos, isAtBoundary, direction, evt, timer) => {
//   let scrollSpeed = 0;
//   const topCutoff = window.innerHeight * 0.2;
//   const bottomCutoff = window.innerHeight - topCutoff;

//   if (evt.y < topCutoff) {
//     scrollSpeed = 0.5 + 2.5 * ((topCutoff - evt.y) / topCutoff);
//     scrollSpeed *= -1;
//   } else if (evt.y > bottomCutoff) {
//     scrollSpeed = 0.5 + 2.5 * ((evt.y - bottomCutoff) / (window.innerHeight - bottomCutoff));
//   }
//   if (isAtBoundary) {
//     scrollSpeed = 0;
//   }
//   const scrollAmount = scrollSpeed * timer;
//   const scroller = document.getElementById('editorWrapper');
//   if (scroller == null) return { scrollAmount: 0, totalScroll: 0 };
//   scroller.scrollBy(0, scrollAmount);
//   return { scrollAmount, totalScroll: scroller.scrollTop };
// };

export const adjustScrollCore = (pos, isAtBoundary, direction, evt, timer) => {
  let scrollSpeed = 0;
  const scroller = document.getElementById('deepInnerEditor');
  if (scroller == null) return { scrollAmount: 0, totalScroll: 0 };
  const scrollerRect = scroller?.getBoundingClientRect();
  const scrollerHeight = scrollerRect.bottom - scrollerRect.top;
  const topCutoff = scrollerRect.top + scrollerHeight * 0.2;
  const bottomCutoff = scrollerRect.bottom - scrollerHeight * 0.2;

  if (evt.y < topCutoff) {
    scrollSpeed = 0.5 + 2.5 * ((topCutoff - evt.y) / topCutoff);
    scrollSpeed *= -1;
  } else if (evt.y > bottomCutoff) {
    scrollSpeed = 0.5 + 2.5 * ((evt.y - bottomCutoff) / (scrollerRect.bottom - bottomCutoff));
  }
  if (isAtBoundary) {
    scrollSpeed = 0;
  }
  const scrollAmount = scrollSpeed * timer;
  scroller.scrollBy(0, scrollAmount);
  return { scrollAmount, totalScroll: scroller.scrollTop };
};

export const adjustScroll = (timer = 5) => {
  let total = 0;
  return (pos, isAtBoundary, newStart, direction, evt) => {
    if (newStart || isAtBoundary) total = 0;
    total += adjustScrollCore(pos, isAtBoundary, direction, evt, timer).scrollAmount;
    return total;
  };
};
