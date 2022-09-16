/* eslint-disable */
import customAPILogo from '@/assets/logos/rest.svg';

const parameters = {};

export const actions = [
];

export const insert = {
  title: 'Custom API',
  subtitle: 'Connect to any internal or external API.',
  icon: customAPILogo,
  id: 'customAPI',
  backButtonId: 'insert',
  children: [],
};

export const configs = [...actions.map((act) => act.children)];
