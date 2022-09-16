/* eslint-disable */
import upsLogo from '@/assets/logos/ups.svg';

const parameters = {};

export const actions = [
  {
    title: 'Track a shipment',
    subtitle: null,
    icon: upsLogo,
    id: 'trackAShipment',
    backButtonId: 'ups',
    hasConfig: true,
    children: [
      {
        hidden: true,
        isRequired: true,
        title: 'Transaction Id',
        id: 'transId',
        help: 'Transaction Id',
        type: 'number',
        value: 19922,
        in: 'header'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Transaction Source',
        id: 'transactionSrc',
        help: 'Transaction Source',
        type: 'text',
        value: 'TransTrack',
        in: 'header'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Access License Number',
        id: 'AccessLicenseNumber',
        help: 'Access License Number',
        type: 'text',
        value: null,
        in: 'header'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Content-Type',
        id: 'Content-Type',
        help: 'Content-Type',
        type: 'text',
        value: 'application/json',
        in: 'header'
      },
      {
        hidden: true,
        isRequired: true,
        title: 'Access',
        id: 'Access',
        help: 'Access',
        type: 'text',
        value: 'application/json',
        in: 'header'
      },
      {
        hidden: false,
        isRequired: true,
        title: 'Shipment ID',
        id: 'shipmentId',
        help: 'Shipment ID',
        type: 'text',
        value: null,
        in: 'path'
      },
    ],
    queryFunction: (shipmentId) => `/track/v1/details/${shipmentId}`,
    keys: []
  },
];

export const insert = {
  title: 'UPS',
  subtitle: 'Track shipments remarkably fast.',
  icon: upsLogo,
  id: 'ups',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
