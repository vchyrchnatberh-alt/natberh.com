import { ILoginValues, IToken } from './authApi.types';
import { api } from '..';

const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<IToken, ILoginValues>({
      query: (body) => ({
        url: `/auth/login`,
        method: 'POST',
        body,
      }),
    }),
    logout: builder.mutation<IToken, void>({
      query: (body) => ({
        url: `/auth/logout`,
        method: 'POST',
        body,
      }),
    }),
}),
  overrideExisting: false,
});


export const { useLoginMutation, useLogoutMutation } = authApi;

