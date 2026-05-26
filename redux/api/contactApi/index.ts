import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { IAppliedForm } from "./contact.type";


export const contactsApi = createApi({
  reducerPath: "contacts",
  baseQuery: fetchBaseQuery({
    baseUrl: `/`,
  }),
  tagTypes: ["contact"],
  endpoints: (builder) => ({
    sendEmail: builder.mutation({
      query: (body) => ({
        url: "api/contact",
        method: "POST",
        mode: 'no-cors',
        body,
      }),
    }),
    sendAppliedForm: builder.mutation({
      query: (body) => ({
        url: "api/vacancyApply",
        method: "POST",
        mode: 'no-cors',
        body,
      }),
    }),
  }),
});

export const { useSendEmailMutation, useSendAppliedFormMutation } = contactsApi;
