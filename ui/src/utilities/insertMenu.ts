/* eslint-disable max-len */

import { universe } from './inserts';

export const root = {
  title: 'Insert',
  subtitle: 'Add super powers to your doc',
  icon: null,
  id: 'insert',
  placeholder: 'Search blocks...',
  backButtonId: null,
  children: universe.inserts,
};

const allObjects = [root, ...universe.inserts, ...universe.actions, ...universe.configs];

export const getObjectById = (id) => {
  const allIds = allObjects.map((o) => o.id);
  const idx = allIds.indexOf(id);
  if (idx === -1) return {};
  return allObjects[idx];
};
