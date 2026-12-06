import { BaseApi, ApiResult } from './BaseApi';
import { UserPayload } from '../utils/userFactory';

export class UserApi extends BaseApi {
  async create(user: UserPayload): Promise<ApiResult> {
    return this.parse(await this.request.post('/api/createAccount', { form: { ...user } }));
  }

  async verifyLogin(email: string, password: string): Promise<ApiResult> {
    return this.parse(await this.request.post('/api/verifyLogin', { form: { email, password } }));
  }

  async getByEmail(email: string): Promise<ApiResult> {
    return this.parse(await this.request.get('/api/getUserDetailByEmail', { params: { email } }));
  }

  async delete(email: string, password: string): Promise<ApiResult> {
    return this.parse(await this.request.delete('/api/deleteAccount', { form: { email, password } }));
  }

    async verifyLoginMissingEmail(password: string): Promise<ApiResult> {
    return this.parse(await this.request.post('/api/verifyLogin', { form: { password } }));
  }

  async deleteVerifyLogin(): Promise<ApiResult> {
    return this.parse(await this.request.delete('/api/verifyLogin'));
  }
  
}