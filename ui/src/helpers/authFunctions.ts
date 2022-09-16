/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-globals */
/* eslint-disable prefer-destructuring */
/* eslint-disable max-len */
/* eslint-disable object-curly-newline */
/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */

import * as usersAPI from '@/apis/users';
import * as helpers from '@/helpers/commonFunctions';

export const lookupEmail = async (context, email) => {
  const flag = await context.$store.dispatch('user/lookupEmail', email);
  return flag;
};

export const passwordlessLogin = async (magic, email) => {
  const did = await magic.auth.loginWithMagicLink({ email });
  return { email, did };
};

export const socialLogin = async (context, magic) => {
  let redirectURI = `${import.meta.env.VITE_BASE_URL}/oauth`;
  if (context.$route?.query?.redirect) {
    redirectURI = `${redirectURI}?redirect=${context.$route?.query?.redirect}`;
  }

  await magic.oauth.loginWithRedirect({
    provider: 'google',
    redirectURI,
    // scope: ['user:email'] /* optional */,
  });
};

export const socialRedirect = async (magic) => {
  const result = await magic.oauth.getRedirectResult();
  const email = result?.oauth?.userInfo?.email;
  const fname = result?.oauth?.userInfo?.givenName;
  const lname = result?.oauth?.userInfo?.familyName;
  const picture = result?.oauth?.userInfo?.picture;
  const did = result?.magic?.idToken;
  return { email, did, fname, lname, picture };
};

export const gatedSignupFlow = async (context, email) => {
  await usersAPI.waitlistUser(email);
  context.cta = 'Signed up';
  context.pageSubtitle = 'Thanks, we will be in touch within 24 hours to onboard you. Want immediate access? Email us at friends@dolphyn.io';
  context.email = '';
  setTimeout(() => {
    context.cta = context.joinCTA;
    context.pageSubtitle = '';
  }, 100000);
};

export const pullIntegrations = async (context, userData) => {
  await Promise.all([
    context.$store.dispatch('modernPages/fetchAllDataList'),
    context.$store.dispatch('integrations/fetchOauthConnections', { userData }),
  ]);
};

export const pullWorkspaceDataSecondary = async (context, userData) => {
  await Promise.all([
    context.$store.dispatch('modernPages/fetchAllDataList'),
    context.$store.dispatch('integrations/fetchOauthConnections', { userData }),
    context.$store.dispatch('user/getAllUsers', userData.userId),
  ]);
};

export const pullWorkspaceData = async (context, userData) => {
  // if (helpers.isObjectNullOrEmpty(userData)) return;
  // await Promise.all([
  //   context.$store.dispatch('modernPages/fetchAllPagesForRoot'),
  //   context.$store.dispatch('modernPages/fetchAllPageMetaSchemas'),
  // ]);
  // await Promise.all([
  //   context.$store.dispatch('modernPages/setAllRootPageObjects'),
  // ]);
};

export const pushNewRoute = (context) => {
  if (context.$route?.query?.redirect) {
    context.$router.push({ path: context.$route.query.redirect });
    return;
  }
  context.$router.push({ path: '/' });
};

export const settingUpWorkspace = async (context, duplicateSignup) => {
  if (context.invite) return;
  if (!(context.signup || context.fromMarketing || context.signupOverride) || duplicateSignup) {
    context.pageTitle = 'Logging in';
    await context.$store.dispatch('kernels/startUserPod');
    return;
  }
  context.pageTitle = 'Creating account';
  context.pageSubtitle = 'May take a few seconds, please do not close the tab';
  await context.$store.dispatch('user/setupUserBackend');
  context.pageTitle = 'Setting up workspace';
  await helpers.sleep(3000);
  context.pageSubtitle = '';
};

export const authenticateUser = async (context, payload) => {
  const existingTitle = context.pageTitle;
  context.pageTitle = 'Verifying credentials';
  const { userData, duplicateSignup } = await context.jwtActions.getUserAuthData(payload);

  if (helpers.isObjectNullOrEmpty(userData)) {
    context.pageTitle = existingTitle;
    context.errorMessage = 'Incorrect credentials. Please check your email again.';
    return;
  }

  if (userData.status !== 'active' || userData.userId == null || userData.userId === '') {
    // context.pageTitle = existingTitle;
    context.pageTitle = 'No access';
    context.errorMessage = 'This account does not have access. Contact friends@dolphyn.io to get immediate access.';
    return;
  }

  context.$store.dispatch('user/updateUserObject', userData);
  context.analyticsInit(userData);

  await settingUpWorkspace(context, duplicateSignup);

  await context.$store.dispatch('user/getUserData', window.localStorage.getItem('d_user_id'));

  await pullWorkspaceData(context, userData);

  pullWorkspaceDataSecondary(context, userData);

  pushNewRoute(context);
};
