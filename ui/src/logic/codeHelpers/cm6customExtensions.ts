/* eslint-disable no-param-reassign */
/* eslint-disable spaced-comment */
/* eslint-disable max-len */
/* eslint-disable import/first */
/* eslint-disable object-curly-newline */
/* eslint-disable import/prefer-default-export */
/* eslint-disable no-unused-vars */
/* eslint-disable max-classes-per-file */
/* eslint-disable arrow-body-style */
/* eslint-disable class-methods-use-this */

import { ViewPlugin, Decoration, WidgetType } from '@codemirror/view';
import * as cm6BasicFunctions from './cm6BasicFunctions';

class Placeholder extends WidgetType {
  constructor(content) {
    super();
    this.content = content;
  }

  toDOM() {
    const wrap = document.createElement('span');
    wrap.className = 'cm-placeholder';
    wrap.style.pointerEvents = 'none';
    wrap.appendChild(typeof this.content === 'string' ? document.createTextNode(this.content) : this.content);
    if (typeof this.content === 'string') {
      wrap.setAttribute('aria-label', `placeholder ${this.content}`);
    } else {
      wrap.setAttribute('aria-hidden', 'true');
    }
    return wrap;
  }

  ignoreEvent() { return false; }
}

const canShowPlaceholder = (view) => {
  const activeLineContent = cm6BasicFunctions.getContentOfActiveLine(view).length;
  const { hasFocus } = view;
  // console.log('inside canShowPlaceholder');
  // console.log(activeLineContent === 0, hasFocus, !cm6BasicFunctions.isSomethingSelected(view));
  return activeLineContent === 0 && hasFocus && !cm6BasicFunctions.isSomethingSelected(view);
};

/**
Extension that enables a placeholder—a piece of example content
to show when the editor is empty.
*/
const customPlaceholder = (content) => {
  return ViewPlugin.fromClass(class {
    constructor(view) {
      this.view = view;
      this.placeholder = Decoration.set([Decoration.widget({ widget: new Placeholder(content), side: 1 }).range(0)]);
    }

    get decorations() {
      const startPosOfActiveLine = cm6BasicFunctions.getStartPosOfActiveLine(this.view);
      this.placeholder = Decoration.set([Decoration.widget({ widget: new Placeholder(content), side: 1 }).range(startPosOfActiveLine)]);
      return canShowPlaceholder(this.view) ? this.placeholder : Decoration.none;
    }
  }, { decorations: (v) => v.decorations });
};

export { customPlaceholder };
