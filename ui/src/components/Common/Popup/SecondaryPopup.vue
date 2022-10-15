<template>
    <div :style="modalStyle" @click.stop="closePopup()">
      <div :style="anchorOriginStyle">
        <div :style="anchorStyle"></div>
        <div :style="absAnchorStyle">
          <div :style="relPopupStyle" ref="container">
            <div
              @click.stop
              tabindex="0"
              :style="popupStyle"
              ref="popupWrapper"
              role="dialog"
            >
              <main :style="mainStyle">
                <component
                  :is="loadedComponent"
                  :vProps="component.props"
                />
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script>
export default {
  name: 'SecondaryPopup',
  props: {
    anchor: Object,
    component: Object,
    isCovering: Boolean, // Also means that this popup is standalone
  },
  data() {
    return {
      invertPopup: false,
      invertX: false,
      offsetY: 0,
      defaultModalStyle: {
        pointerEvents: 'auto',
        outline: '0',
      },
      defaultAbsAnchorStyle: {
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      },
      defaultRelPopupStyle: {
        position: 'relative',
        pointerEvents: 'auto',
      },
      defaultPopupStyle: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        opacity: '1',
        outline: '0',
      },
      defaultMainStyle: {
        position: 'relative',
        borderRadius: '4px',
        overflow: 'hidden',
        maxWidth: 'calc(100vw - 24px)',
      },
    };
  },
  computed: {
    loadedComponent() {
      const components = {
      };

      return components[this.component.name];
    },
    modalStyle() {
      if (this.isCovering) {
        return {
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100vw',
          height: '100vh',
          ...this.defaultModalStyle,
        };
      }

      return {
        ...this.defaultModalStyle,
      };
    },
    anchorOriginStyle() {
      return {
        position: 'fixed',
        top: `${this.anchor.top}px`,
        left: `${this.anchor.left}px`,
        pointerEvents: 'none',
      };
    },
    anchorStyle() {
      return {
        height: `${this.anchor.height}px`,
        width: `${this.anchor.width}px`,
      };
    },
    absAnchorStyleAdjacent() {
      if (this.invertX) {
        return {
          ...this.defaultAbsAnchorStyle,
          alignItems: 'flex-end',
          justifyContent: 'center',
        };
      }

      return {
        ...this.defaultAbsAnchorStyle,
        alignItems: 'flex-start',
        justifyContent: 'center',
      };
    },
    absAnchorStyle() {
      if (!this.isCovering) {
        return this.absAnchorStyleAdjacent;
      }

      let justifyContent = 'flex-start';

      if (this.invertPopup) {
        justifyContent = 'flex-end';
      }

      return {
        ...this.defaultAbsAnchorStyle,
        justifyContent,
      };
    },
    relPopupStyle() {
      if (this.isCovering) {
        if (this.invertPopup) {
          return {
            ...this.defaultRelPopupStyle,
            bottom: '100%',
          };
        }

        return {
          ...this.defaultRelPopupStyle,
          top: '100%',
        };
      }

      // Invert X if necessary
      if (this.invertX) {
        return {
          ...this.defaultRelPopupStyle,
          right: '100%',
        };
      }

      return {
        ...this.defaultRelPopupStyle,
        left: '100%',
      };
    },
    adjacencyTransform() {
      if (this.invertX) {
        return {
          right: '0px',
          top: `${this.offsetY}px`,
          flexDirection: 'row',
          transformOrigin: 'right 50%',
        };
      }

      return {
        left: '0px',
        top: `${this.offsetY}px`,
        flexDirection: 'row-reverse',
        transformOrigin: 'left 50%',
      };
    },
    popupStyle() {
      let transform = {
        left: '0px',
        top: `${this.offsetY}px`,
      };

      if (this.isCovering) {
        transform = {
          ...transform,
          flexDirection: 'column-reverse',
          transformOrigin: '0% top',
        };
      } else {
        transform = this.adjacencyTransform;
      }

      if (this.invertPopup) {
        transform.transformOrigin = '0% bottom';
        transform.flexDirection = 'column';
        delete transform.top;
        transform.bottom = '0px';
      }

      return {
        ...this.defaultPopupStyle,
        ...transform,
      };
    },
    mainStyle() {
      return {
        ...this.defaultMainStyle,
        background: this.appTheme.palette.neutral[0],
        boxShadow: this.appTheme.popupBoxShadow,
      };
    },
  },
  methods: {
    showPopup() {
    },
    closePopup() {
      this.hideSecondaryPopup();
    },
    adjustYIfNeeded() {
      const rect = this.$refs.popupWrapper.getBoundingClientRect();
      if (rect.y + rect.height > window.innerHeight) {
        const delta = rect.y + rect.height - window.innerHeight;
        if (delta > 100) {
          this.invertPopup = true;
        } else {
          this.offsetY = (-1 * delta) - 12;
        }
      }
    },
    invertXIfNeeded() {
      const rect = this.$refs.popupWrapper.getBoundingClientRect();
      if (rect.x + rect.width > window.innerWidth) this.invertX = true;
    },
  },
  mounted() {
    // Wait for the popup to render since the height is arbitrary
    this.$nextTick(() => {
      this.adjustYIfNeeded();
      this.invertXIfNeeded();
    });
  },
  unmounted() {
  },
};
</script>
