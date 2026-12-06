import { APIRequestContext, APIResponse } from '@playwright/test';

export interface ApiResult<T = any> {
  httpStatus: number;   // real HTTP status
  code: number;         // status the API reports in the body (falls back to httpStatus)
  message?: string;
  body: T;
}

export abstract class BaseApi {
  constructor(protected request: APIRequestContext) {}

  protected async parse(res: APIResponse): Promise<ApiResult> {
    const body = await res.json();
    return {
      httpStatus: res.status(),
      code: body.responseCode ?? res.status(),
      message: body.message,
      body,
    };
  }
}