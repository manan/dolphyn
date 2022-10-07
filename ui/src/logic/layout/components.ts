/* eslint-disable arrow-body-style */
/* eslint-disable no-param-reassign */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
/* eslint-disable import/prefer-default-export */

const compareWithKeyPath = (keyPath: string[] = []) => {
  return (a, b) => {
    let innerA = a;
    let innerB = b;
    for (let i = 0; i < keyPath.length; i += 1) {
      innerA = innerA[keyPath[i]];
      innerB = innerB[keyPath[i]];
    }
    if (innerA.y < innerB.y) return -1;
    if (innerA.y > innerB.y) return 1;
    if (innerA.x < innerB.x) return -1;
    if (innerA.x > innerB.x) return 1;
    return 0;
  };
};

export const orderComponents = (blocks, { display = 'dekstop' }) => {
  return blocks.sort(compareWithKeyPath(['position', display]));
};
