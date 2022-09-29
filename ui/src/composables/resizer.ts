/* eslint-disable arrow-body-style */
/* eslint-disable @typescript-eslint/ban-types */
/* eslint-disable no-unused-vars */
/* eslint-disable curly */
/* eslint-disable nonblock-statement-body-position */
/* eslint-disable max-len */
/* eslint-disable semi */

import { computed, ref, unref } from 'vue';
import type { MaybeComputedRef } from '@vueuse/shared'
import { isClient, toRefs } from '@vueuse/shared'
import { useEventListener } from '@vueuse/core';

const resolveUnref = (r) => {
  return typeof r === 'function' ? r() : unref(r);
};

export interface ConfigurableWindow {
  /*
   * Specify a custom `window` instance, e.g. working with iframes or in testing environments.
   */
  window?: Window
}

export interface ConfigurableDocument {
  /*
   * Specify a custom `document` instance, e.g. working with iframes or in testing environments.
   */
  document?: Document
}

export interface ConfigurableNavigator {
  /*
   * Specify a custom `navigator` instance, e.g. working with iframes or in testing environments.
   */
  navigator?: Navigator
}

export interface ConfigurableLocation {
  /*
   * Specify a custom `location` instance, e.g. working with iframes or in testing environments.
   */
  location?: Location
}

export const defaultWindow = /* #__PURE__ */ isClient ? window : undefined
export const defaultDocument = /* #__PURE__ */ isClient ? window.document : undefined
export const defaultNavigator = /* #__PURE__ */ isClient ? window.navigator : undefined
export const defaultLocation = /* #__PURE__ */ isClient ? window.location : undefined

export interface Position {
  x: number
  y: number
}

export interface RenderableComponent {
  /**
   * The element that the component should be rendered as
   *
   * @default 'div'
   */
  as?: Object | string
}

export type PointerType = 'mouse' | 'touch' | 'pen'

export interface UseDraggableOptions {
  /**
   * Only start the dragging when click on the element directly
   *
   * @default false
   */
  exact?: MaybeComputedRef<boolean>

  /**
   * Prevent events defaults
   *
   * @default false
   */
  preventDefault?: MaybeComputedRef<boolean>

  /**
   * Prevent events propagation
   *
   * @default false
   */
  stopPropagation?: MaybeComputedRef<boolean>

  /**
   * Element to attach `pointermove` and `pointerup` events to.
   *
   * @default window
   */
  draggingElement?: MaybeComputedRef<HTMLElement | SVGElement | Window | Document | null | undefined>

  /**
   * Handle that triggers the drag event
   *
   * @default target
   */
  handle?: MaybeComputedRef<HTMLElement | SVGElement | null | undefined>

  /**
   * Pointer types that listen to.
   *
   * @default ['mouse', 'touch', 'pen']
   */
  pointerTypes?: PointerType[]

  /**
   * Initial position of the element.
   *
   * @default { x: 0, y: 0 }
   */
  initialValue?: MaybeComputedRef<Position>

  /**
   * Callback when the dragging starts. Return `false` to prevent dragging.
   */
  onStart?: (position: Position, event: PointerEvent) => number

  /**
   * Callback during dragging.
   */
  onMove?: (position: Position, isAtBoundary: boolean, event: PointerEvent) => void

  /**
   * Callback when dragging end.
   */
  onEnd?: (position: Position, event: PointerEvent) => void

  gridCount?: MaybeComputedRef<number>

  columnWidth?: MaybeComputedRef<number>

  initialDim?: MaybeComputedRef<number>

  direction?: MaybeComputedRef<string>

  maxHeight?: MaybeComputedRef<number>
}

/**
 * Make elements draggable.
 *
 * @see https://vueuse.org/useDraggable
 * @param target
 * @param options
 */
export function useResizerInGrid(target: MaybeComputedRef<HTMLElement | SVGElement | null | undefined>, options: UseDraggableOptions = {}) {
  const draggingElement = options.draggingElement ?? defaultWindow
  const draggingHandle = options.handle ?? target
  const position = ref<Position>(resolveUnref(options.initialValue) ?? { x: 0, y: 0 });
  const pressedDelta = ref<Position>()
  const isAtBoundary = ref<boolean>(false);
  const startRect = { x: 0, y: 0 };
  let initialDim = resolveUnref(options.initialDim);
  const direction = resolveUnref(options.direction);

  const filterEvent = (e: PointerEvent) => {
    if (options.pointerTypes)
      return options.pointerTypes.includes(e.pointerType as PointerType)
    return true
  }

  const handleEvent = (e: PointerEvent) => {
    if (resolveUnref(options.preventDefault))
      e.preventDefault()
    if (resolveUnref(options.stopPropagation))
      e.stopPropagation()
  }

  const start = (e: PointerEvent) => {
    if (!filterEvent(e))
      return
    if (resolveUnref(options.exact) && e.target !== resolveUnref(target))
      return

    const rect = resolveUnref(target)!.getBoundingClientRect();
    startRect.x = rect.left;
    startRect.y = rect.top;
    const pos = {
      x: e.pageX - rect.left,
      y: e.pageY - rect.top,
    }

    const res: any = options.onStart?.(pos, e);
    initialDim = res;
    pressedDelta.value = pos;
    handleEvent(e)
  }
  const move = (e: PointerEvent) => {
    if (!filterEvent(e)) return
    if (!pressedDelta.value) return

    position.value = {
      x: e.pageX - pressedDelta.value.x - startRect.x,
      y: e.pageY - pressedDelta.value.y - startRect.y,
    }

    const totalWidth = resolveUnref(options.gridCount) * resolveUnref(options.columnWidth);
    const totalHeight = resolveUnref(options.maxHeight) ?? 700;

    if (direction === 'right') {
      isAtBoundary.value = position.value.x + startRect.x - (document.getElementById('editor')?.getBoundingClientRect()?.left ?? 0) >= totalWidth;
      if (isAtBoundary.value) position.value.x = totalWidth - startRect.x + (document.getElementById('editor')?.getBoundingClientRect()?.left ?? 0);
      if (position.value.x + initialDim * resolveUnref(options.columnWidth) <= 3 * resolveUnref(options.columnWidth)) {
        position.value.x = (3 - initialDim) * resolveUnref(options.columnWidth);
      }
    }

    if (direction === 'left') {
      isAtBoundary.value = position.value.x + startRect.x - (document.getElementById('editor')?.getBoundingClientRect()?.left ?? 0) <= 0;
      if (isAtBoundary.value) position.value.x = 0 - startRect.x + (document.getElementById('editor')?.getBoundingClientRect()?.left ?? 0);
      if (position.value.x + initialDim * resolveUnref(options.columnWidth) <= 3 * resolveUnref(options.columnWidth)) {
        position.value.x = (3 - initialDim) * resolveUnref(options.columnWidth);
      }
    }

    if (direction === 'bottom') {
      isAtBoundary.value = position.value.y + startRect.y - (document.getElementById('editor')?.getBoundingClientRect()?.top ?? 0) >= totalHeight;
      if (isAtBoundary.value) position.value.y = totalHeight - startRect.y + (document.getElementById('editor')?.getBoundingClientRect()?.top ?? 0);
      if (position.value.y + initialDim * resolveUnref(options.columnWidth) <= 1 * resolveUnref(options.columnWidth)) {
        position.value.y = (1 - initialDim) * resolveUnref(options.columnWidth);
      }
    }

    if (direction === 'top') {
      isAtBoundary.value = position.value.y + startRect.y - (document.getElementById('editor')?.getBoundingClientRect()?.top ?? 0) <= 0;
      if (isAtBoundary.value) position.value.y = 0 - startRect.y + (document.getElementById('editor')?.getBoundingClientRect()?.top ?? 0);
      if (position.value.y + initialDim * resolveUnref(options.columnWidth) <= 1 * resolveUnref(options.columnWidth)) {
        position.value.y = (1 - initialDim) * resolveUnref(options.columnWidth);
      }
    }

    handleEvent(e)
  }
  const end = (e: PointerEvent) => {
    if (!filterEvent(e)) return;
    if (!pressedDelta.value) return;
    pressedDelta.value = undefined
    options.onEnd?.(position.value, e);
    handleEvent(e);
  }

  if (isClient) {
    useEventListener(draggingHandle, 'pointerdown', start, true)
    useEventListener(draggingElement, 'pointermove', move, true)
    useEventListener(draggingElement, 'pointerup', end, true)
  }

  return {
    ...toRefs(position),
    position,
    isResizing: computed(() => !!pressedDelta.value),
    isResizingAtBoundary: computed(() => !!pressedDelta.value && isAtBoundary.value),
    style: computed(() => `left:${position.value.x}px;top:${position.value.y}px;`),
  };
}
