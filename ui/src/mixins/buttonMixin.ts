import { defineComponent } from 'vue';

export default defineComponent({
  props: {
    tooltip: Object,
    dragging: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      hovering: false,
      active: false,
    };
  },
  computed: {
    disabled() {
      return false;
    },
  },
  watch: {
    dragging() {
      if (this.dragging) {
        this.hovering = false;
        this.active = false;
      }
    },
  },
  methods: {
    mouseOver() {
      if (this.disabled || this.dragging) {
        this.hovering = false;
        this.hideTooltip();
        return;
      }

      this.hovering = true;
      this.showTooltip();
    },
    mouseLeave() {
      if (this.disabled) return;
      this.hovering = false;
      this.active = false;
      this.hideTooltip();
    },
    mouseDown() {
      if (this.disabled || this.dragging) {
        this.active = false;
        this.hideTooltip();
        return;
      }

      this.active = true;
    },
    mouseUp() {
      if (this.disabled) return;
      this.active = false;
    },
    showTooltip() {
      if (!this.tooltip) return;

      // where to position the tooltip relative to the anchor
      let from = 'top';
      if (this.tooltip.from) {
        from = this.tooltip.from;
      }

      // All tooltips need to pass an anchor, relative direction
      // and the some context of the content to display
      const payload = {
        ...this.tooltip,
        from,
        anchor: this.$el.getBoundingClientRect(),
      };

      this.emitter.emit('show-tooltip', payload);
    },
    hideTooltip() {
      if (!this.tooltip) return;
      this.emitter.emit('hide-tooltip');
    },
  },
  beforeUnmount() {
    this.hideTooltip();
  },
});
