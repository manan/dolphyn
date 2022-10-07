/* eslint-disable consistent-return */
/* eslint-disable max-len */
/* eslint-disable import/namespace */
/* eslint-disable no-unused-vars */

import { createRouter, createWebHistory } from 'vue-router';

const AppBuilder = () => import('../views/AppBuilder.vue');
const NotFound = () => import('../views/NotFound.vue');
const Table = () => import('../components/Embeds/Table/Table.vue');

const routes = [
  {
    path: '/',
    redirect: { path: '/home/apps' },
  },
  {
    path: '/apps/view/:pageId',
    name: 'AppView',
    component: AppBuilder,
    props: true,
    meta: {
      protected: true,
    },
  },
  {
    path: '/apps/edit/:pageId',
    name: 'AppEdit',
    component: AppBuilder,
    props: true,
    meta: {
      protected: true,
    },
  },
  {
    path: '/public/apps/:pageId',
    name: 'PublicAppView',
    component: AppBuilder,
    props: true,
  },
  {
    path: '/home',
    redirect: { path: '/home/apps' },
  },
  {
    path: '/table',
    name: 'AppTable',
    component: Table,
    props: true,
    meta: {
      protected: true,
    },
  },
  // {
  //   path: '/home/apps',
  //   component: ListPage,
  //   props: { itemType: 'app' },
  //   meta: {
  //     protected: true,
  //   },
  // },
  // {
  //   path: '/home/integrations',
  //   component: ListPage,
  //   props: { itemType: 'integration' },
  //   meta: {
  //     protected: true,
  //   },
  // },
  // {
  //   path: '/home/queries',
  //   component: ListPage,
  //   props: { itemType: 'query' },
  //   meta: {
  //     protected: true,
  //   },
  // },
  // {
  //   path: '/login',
  //   name: 'login',
  //   component: Gate,
  //   props: { signup: false },
  //   meta: {
  //     public: true,
  //     onlyWhenLoggedOut: true,
  //   },
  // },
  // {
  //   path: '/signup',
  //   name: 'signup',
  //   component: Gate,
  //   props: { signup: true },
  //   meta: {
  //     public: true,
  //     onlyWhenLoggedOut: true,
  //   },
  // },
  // {
  //   path: '/invite',
  //   name: 'invite',
  //   component: Gate,
  //   props: { invite: true },
  //   meta: {
  //     public: true,
  //     onlyWhenLoggedOut: true,
  //   },
  // },
  // {
  //   path: '/waitlist',
  //   name: 'waitlist',
  //   props: true,
  //   component: Waitlist,
  //   meta: {
  //     public: true,
  //     onlyWhenLoggedOut: true,
  //   },
  // },
  // {
  //   path: '/oauth',
  //   name: 'oauth',
  //   component: Gate,
  //   props: { oauth: true },
  //   meta: {
  //     public: true,
  //     onlyWhenLoggedOut: false,
  //   },
  // },
  // {
  //   path: '/authError',
  //   name: 'authError',
  //   component: Auth,
  //   props: { isError: true },
  //   meta: {
  //     onlyWhenLoggedOut: false,
  //   },
  // },
  // {
  //   path: '/authSuccess',
  //   name: 'authSuccess',
  //   component: Auth,
  //   props: { isError: false },
  //   meta: {
  //     onlyWhenLoggedOut: false,
  //   },
  // },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
  {
    path: '/:pathMatch(.*)',
    name: 'BadNotFound',
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const onlyWhenLoggedOut = to.matched.some((record) => record.meta.onlyWhenLoggedOut);
  const t1 = performance.now();
  const accessToken = 'dolphyn_override';
  const t2 = performance.now();
  // console.log(`refreshing token took ${t2 - t1} ms`);
  const loggedIn = !!(accessToken);

  if (loggedIn && onlyWhenLoggedOut) {
    return next('/');
  }

  const protectedRoute = to.matched.some((record) => record.meta.protected);
  if (!loggedIn && protectedRoute) {
    return next({ path: '/login', query: { redirect: to.path } });
  }

  next();
});

export default router;
