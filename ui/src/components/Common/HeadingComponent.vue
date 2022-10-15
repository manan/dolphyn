<template>
  <div style="flex-shrink: 0;">
    <div :style="headingContainerStyle">
      <div :style="titleContainerStyle">
        &nbsp;
        <div :style="titleStyle">
          {{ text }}
          <div :style="sourceContainerStyle">
            <slot name="sourceSwitcher">
              <Icon
                :src="icon"
                :height='14'
                :width='14'
                :style="titleIconStyle"
              />
              <span :style="targetStyle">{{ target }}</span>
            </slot>
          </div>
        </div>
      </div>
      <div :style="helpContainerStyle">
        <a
          target="_blank"
          :href="helpLink"
          :style="aStyle"
        >
          <slot name="extra">
            <Button :leftIcon="{ icon: helpIcon, isSecondary: true }" />
          </slot>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import Icon from '@/components/Common/Icon.vue';
import Button from '@/components/Common/Button/Button.vue';

import helpIcon from '@/assets/icons/icon-help.svg';
import closeIcon from '@/assets/icons/icon-close.svg';
import tableIcon from '@/assets/icons/icon-table.svg';

export default {
  name: 'HeadingComponent',
  components: {
    Icon,
    Button,
  },
  props: {
    text: String,
    icon: String,
    target: String,
    helpLink: String,
  },
  data() {
    return {
      headingContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        lineHeight: '1.2',
        width: '100%',
        userSelect: 'none',
        minHeight: '28px',
        fontSize: '0.875rem',
        height: '38px',
        paddingTop: '6px',
      },
      titleContainerStyle: {
        margin: '0 14px',
        minWidth: '0',
        flex: '1 1 auto',
        position: 'relative',
        width: '100%',
      },
      sourceContainerStyle: {
        display: 'flex',
        alignItems: 'center',
        marginLeft: '4px',
      },
      defaultTitleStyle: {
        display: 'flex',
        alignItems: 'center',
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
      },
      titleIconStyle: {
        display: 'inline',
        flexShrink: '0',
        marginLeft: '6px',
        marginRight: '3px',
        verticalAlign: 'bottom',
      },
      helpContainerStyle: {
        marginLeft: 'auto',
        marginRight: '14px',
        flexShrink: '0',
      },
      aStyle: {
        display: 'block',
        cursor: 'pointer',
        textDecoration: 'none',
        userSelect: 'none',
      },
      helpIcon,
      closeIcon,
      tableIcon,
    };
  },
  computed: {
    titleStyle() {
      return {
        ...this.defaultTitleStyle,
        color: this.appTheme.palette.neutral[900],
      };
    },
    targetStyle() {
      return {
        fontWeight: '700',
      };
    },
  },
  methods: {
    toggleSource(event) {
      console.log(event);
    },
  },
};
</script>
