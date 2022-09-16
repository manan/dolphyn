import kubernetesLogo from '@/assets/logos/kubernetes.svg';

export const mainRow = {
  title: 'Kubernetes',
  subtitle: 'Track nodes, pods etc',
  icon: kubernetesLogo,
  id: 'kubernetes',
  backButtonId: 'insert',
  available: true,
  childrenId: ['listNodes', 'listPods'],
};

export const allRows = {
  kubernetes: mainRow,
  listNodes: {
    title: 'List nodes',
    subtitle: 'Query for nodes in your cluster',
    icon: kubernetesLogo,
    id: 'listNodes',
    backButtonId: 'kubernetes',
    childrenId: ['watchListNode'],
    available: true,
    hasConfig: true,
  },
  listPods: {
    title: 'List pods',
    subtitle: 'Query for pods in your cluster',
    icon: kubernetesLogo,
    id: 'listPods',
    backButtonId: 'kubernetes',
    childrenId: ['watchListPod'],
    available: true,
    hasConfig: true,
  },
  watchListNode: {
    title: 'Watch (Optional)',
    subtitle: 'Stream changes as add, update or remove',
    icon: null,
    id: 'watchListNode',
    backButtonId: null,
    isConfig: true,
    isBoolean: true,
    isOn: false,
  },
  watchListPod: {
    title: 'Watch (Optional)',
    subtitle: 'Stream changes as add, update or remove',
    icon: null,
    id: 'watchListPod',
    backButtonId: null,
    isConfig: true,
    isBoolean: true,
    isOn: false,
  },
};
