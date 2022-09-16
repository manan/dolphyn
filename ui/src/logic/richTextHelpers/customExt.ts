import StarterKit from '@tiptap/starter-kit';

const CustomStarterKit = StarterKit.extend({
  addKeyboardShortcuts() {
    return {
      Backspace: () => {
        console.log('backspace in rich text');
      },
    };
  },
});

export default { CustomStarterKit };
