export const handleStatusOfTableCodeExecution = (context, result) => {
  // if no error, close any popups and remove the transform column window in case it's open
  if (result.error == null) {
    // this.errorForTableOps = '';
    context.$store.dispatch('modernTables/changeStatusOfOps', { id: result.id, from: 'inprogress', to: 'success' });
    context.$store.dispatch('modernTables/saveTableStateInDB', { id: result.id });
    return;
  }
  // if has error, set the variable errorForTableOps
  // this.errorForTableOps = result.error;
  context.$store.dispatch('modernTables/changeStatusOfOps', { id: result.id, from: 'inprogress', to: 'failed' });
  context.$store.dispatch('modernTables/saveTableStateInDB', { id: result.id });
};

export const dummy = null;
