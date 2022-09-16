/* eslint-disable no-param-reassign */
/* eslint-disable import/prefer-default-export */
import * as bodyScrollLock from 'body-scroll-lock';

export const clickOutside = {
  beforeMount: (el, binding) => {
    el.clickOutsideEvent = (event) => {
      // here we check that click was outside the el and its children
      if (!(el === event.target || el.contains(event.target))) {
        // and if it is outside, call method provided in attribute value
        binding.value();
      }
    };
    document.addEventListener('click', el.clickOutsideEvent);
  },
  unmounted: (el) => {
    document.removeEventListener('click', el.clickOutsideEvent);
  },
};

export const scrollLock = {
  beforeMount: (el) => {
    bodyScrollLock.disableBodyScroll(el);
  },
  beforeUnmount: (el) => {
    bodyScrollLock.enableBodyScroll(el);
  },
};
