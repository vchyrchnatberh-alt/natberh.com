import { api } from '..';
import { IEditVacancy } from '../vacancyApi/vacancyApi.types';
import { IAddRecruting, IEditRecruting, IRecruting } from './recruting.types';

const recrutingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    addRecruiter: builder.mutation<IRecruting, FormData>({
      query: (body) => ({
        url: `/recruiter`,
        method: 'POST',
        body,
      }),
       invalidatesTags: ["Recruiter"],
    }),
      getRecruiters: builder.query<IRecruting[], void>({
        query: () => '/recruiter',
        providesTags: ["Recruiter"],
      }),
      getRecruiterById: builder.query<IRecruting, number>({
      query: (id) => `/recruiter/${id}`,
      providesTags: ["Recruiter"],
    }),
      deleteRecruiter: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/recruiter/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Recruiter"],
      }),
       updateRecruiter: builder.mutation<IRecruting, IEditRecruting>({
      query: ({ id, body }) => ({
        url: `/recruiter/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Recruiter"],
    }),
}),
  overrideExisting: false,
});

export const { useAddRecruiterMutation, useGetRecruitersQuery, useDeleteRecruiterMutation, useGetRecruiterByIdQuery, useUpdateRecruiterMutation } = recrutingApi;