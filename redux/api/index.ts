import {
  setCredentials,
  unSetCredentials,
} from 'redux/features/authSlice/index';
import { RootState } from 'redux/store/store';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BACKEND_URL,
  credentials: 'same-origin',
  prepareHeaders(headers, { getState }) {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});


export const api = createApi({
  baseQuery,

tagTypes: ['Vacancy', 'Recruiter'],

  refetchOnFocus: true,
  endpoints: () => ({}),
});

api.injectEndpoints({ endpoints: () => ({}) });
