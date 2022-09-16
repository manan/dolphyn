import type { AxiosResponse } from 'axios';

export interface ModifiedAxiosResponse extends AxiosResponse {
  jwtAction?: string,
}
