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
  onStart?: (position: Position, event: PointerEvent) => void | false

  /**
   * Callback during dragging.
   */
  onMove?: (position: Position, isAtBoundary: boolean, newStart: boolean, direction: string, event: PointerEvent) => void

  /**
   * Callback when dragging end.
   */
  onEnd?: (position: Position, event: PointerEvent) => void

  gridCount?: MaybeComputedRef<number>

  columnWidth?: MaybeComputedRef<number>
}

/**
 * Make elements draggable.
 *
 * @see https://vueuse.org/useDraggable
 * @param target
 * @param options
 */
export function useDraggableInGrid(target: MaybeComputedRef<HTMLElement | SVGElement | null | undefined>, options: UseDraggableOptions = {}) {
  const draggingElement = options.draggingElement ?? defaultWindow
  const draggingHandle = options.handle ?? target
  const position = ref<Position>(resolveUnref(options.initialValue) ?? { x: 0, y: 0 })
  const pressedDelta = ref<Position>()
  const isAtBoundary = ref<boolean>(false);
  const startRect = { x: 0, y: 0 };
  let initialValue = resolveUnref(options.initialValue);
  const newStart = ref(true);
  const direction = ref('down');
  const oldY = ref(0);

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
    if (options.onStart?.(pos, e) === false) return;
    pressedDelta.value = pos
    handleEvent(e)
  }
  const move = (e: PointerEvent) => {
    if (!filterEvent(e))
      return
    if (!pressedDelta.value)
      return
    position.value = {
      x: e.pageX - pressedDelta.value.x - startRect.x + initialValue.x,
      y: e.pageY - pressedDelta.value.y - startRect.y + initialValue.y,
    }

    const totalWidth = resolveUnref(options.gridCount) * resolveUnref(options.columnWidth);
    let rect = resolveUnref(target)!.getBoundingClientRect();

    isAtBoundary.value = position.value.x <= 0 || position.value.y <= 0
      || position.value.x + rect.width >= totalWidth || position.value.y + rect.height >= totalWidth;

    // if drag goes to left or top of the editor, clamp it
    if (position.value.x <= 0) position.value.x = 0;
    if (position.value.y <= 0) position.value.y = 0;

    // if drag goes to right or bottom of the editor, clamp it
    if (position.value.x + rect.width >= totalWidth) position.value.x = totalWidth - rect.width;
    if (position.value.y + rect.height >= totalWidth) position.value.y = totalWidth - rect.height;

    direction.value = position.value.y >= oldY.value ? 'down' : 'up';
    const onMoveResult: any = options.onMove?.(position.value, isAtBoundary.value, newStart.value, direction.value, e);
    rect = resolveUnref(target)!.getBoundingClientRect();

    if (!isAtBoundary.value && !!onMoveResult) {
      position.value.y += onMoveResult;
    }

    isAtBoundary.value = position.value.x <= 0 || position.value.y <= 0
      || position.value.x + rect.width >= totalWidth || position.value.y + rect.height >= totalWidth;

    // if drag goes to left or top of the editor, clamp it
    if (position.value.x <= 0) position.value.x = 0;
    if (position.value.y <= 0) position.value.y = 0;

    // if drag goes to right or bottom of the editor, clamp it
    if (position.value.x + rect.width >= totalWidth) position.value.x = totalWidth - rect.width;
    if (position.value.y + rect.height >= totalWidth) position.value.y = totalWidth - rect.height;

    newStart.value = false;
    oldY.value = position.value.y;
    handleEvent(e)
  }
  const end = (e: PointerEvent) => {
    if (!filterEvent(e)) return;
    if (!pressedDelta.value) return;

    initialValue = position.value;
    pressedDelta.value = undefined
    newStart.value = true;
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
    isDragging: computed(() => !!pressedDelta.value),
    isDraggingAtBoundary: computed(() => !!pressedDelta.value && isAtBoundary.value),
    style: computed(() => `left:${position.value.x}px;top:${position.value.y}px;`),
  };
}

export type UseDraggableReturn = ReturnType<typeof useDraggableInGrid>;
