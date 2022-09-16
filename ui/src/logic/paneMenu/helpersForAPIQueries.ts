const getInfoKeysForService = (service) => {
  if (service === 'snowflake') return ['username', 'password', 'account'];
  if (service === 'bigQuery') return ['project', 'serviceAccount'];
  if (service === 'datadog') return ['apiKey', 'applicationKey'];
  if (service === 'ups') return ['AccessLicenseNumber'];
  return [];
};

export const constructInfoObect = (service, configRows) => {
  const keys = getInfoKeysForService(service);
  const result = {};
  const configIds = configRows.map((row) => row.id);
  keys.forEach((k) => {
    const idx = configIds.indexOf(k);
    if (idx === -1) return;
    result[k] = configRows[idx]?.value;
  });
  return result;
};

export const constructConfig = (service, configRows) => {
  if (service === 'zendesk') {
    const config = { subdomain: configRows[0]?.value };
    const configBackup = { subdomain: 'd3v-dolphyn' };
    if (import.meta.env.PROD) return config;
    return configBackup;
  }
  if (service === 'snowflake' || service === 'bigQuery' || service === 'datadog' || service === 'ups') return constructInfoObect(service, configRows);
  return {};
};

export const omitKeysFromObject = (object, keys: string[] = []) => {
  const result = {};
  Object.keys(object).forEach((k) => {
    if (keys.includes(k)) return;
    result[k] = object[k];
  });
  return result;
};
