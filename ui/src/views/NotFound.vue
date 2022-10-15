<template>
  <div>
    <header :style="headerStyle">
      <div :style="headerContainerStyle">
        <nav :style="navStyle">
          <div style="flex-shrink: 0;">
            <a :href="homePage" style="text-decoration: none; user-select: none; color: #333;">
              <div style="display: flex; align-items: center;">
                <img alt="" src="/favicon.svg" :style="navIconStyle" />
                <div :style="logoStyle">Dolphyn</div>
              </div>
            </a>
          </div>
          <div style="flex: 1 1 0%; display: flex; justify-content: center;"></div>
          <Button
            title="Log in"
            @click="navToLogin()"
            v-if="!isLoggedIn"
          />
        </nav>
      </div>
    </header>
    <div style="width: 100%; height: 80px;" />
    <main :style="mainStyle">
      <section :style="mainSectionStyle">
        <div :style="containerStyle">
          <div :style="titleStyle">
            {{ error }}
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import { defineComponent } from 'vue';
import Button from '@/components/Common/Button/Button.vue';

export default defineComponent({
  name: 'NotFound',
  inject: ['jwtActions', 'global'],
  components: {
    Button,
  },
  props: {
    error: {
      type: String,
      default: 'Error! Content Not Found.',
    },
  },
  data() {
    return {
      headerStyle: {
        position: 'fixed',
        zIndex: '99',
        fontFamily: 'Inter',
        width: '100%',
      },
      defaultHeaderContainerStyle: {
        fontSize: '1rem',
        whiteSpace: 'no-wrap',
        top: '0',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      },
      navStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: '1300px',
        padding: '0 20px',
        height: '80px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'none',
      },
      navIconStyle: {
        width: '30px',
        height: '30px',
        flexShrink: '0',
        marginRight: '10px',
      },
      defaultMainStyle: {
        fontFamily: 'Inter',
        lineHeight: '1.5',
        fontSize: '0.875rem',
        height: 'calc(100vh - 80px)',
      },
      mainSectionStyle: {
        padding: '0 60px',
        margin: '0 auto',
        overflow: 'visible',
      },
      containerStyle: {
        maxWidth: '940px',
        width: '100%',
        margin: '0 auto',
        borderRadius: '4px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      },
      titleStyle: {
        fontSize: '3.125rem',
        margin: '120px 0 18px',
        fontWeight: '800',
        textAlign: 'center',
      },
    };
  },
  computed: {
    isLoggedIn() {
      return this.jwtActions.isLoggedIn();
    },
    homePage() {
      return `${import.meta.env.VITE_BASE_URL}/home`;
    },
    headerContainerStyle() {
      return {
        ...this.defaultHeaderContainerStyle,
        background: this.appTheme.palette.neutral[0],
      };
    },
    mainStyle() {
      return {
        ...this.defaultMainStyle,
        color: this.appTheme.palette.neutral[900],
        background: this.appTheme.palette.neutral[0],
      };
    },
    logoStyle() {
      return {
        fontWeight: '500',
        fontSize: '1rem',
        color: this.appTheme.palette.neutral[900],
      };
    },
  },
  methods: {
    navToLogin() {
      window.location.href = '/login';
    },
  },
  mounted() {
    this.global.setBadPath(true);
  },
});
</script>

<style scoped>
</style>
