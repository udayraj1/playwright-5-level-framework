import { BaseApi, ApiResult } from './BaseApi';

export class ProductApi extends BaseApi {
  async list(): Promise<ApiResult> {
    return this.parse(await this.request.get('/api/productsList'));
  }

  async postList(): Promise<ApiResult> {
    return this.parse(await this.request.post('/api/productsList'));
  }

    async search(term?: string): Promise<ApiResult> {
    const form = term === undefined ? {} : { search_product: term };
    return this.parse(await this.request.post('/api/searchProduct', { form }));
  }

  async brands(): Promise<ApiResult> {
    return this.parse(await this.request.get('/api/brandsList'));
  }

  async putBrands(): Promise<ApiResult> {
    return this.parse(await this.request.put('/api/brandsList'));
  }

}