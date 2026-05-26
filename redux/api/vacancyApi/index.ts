import { api } from "..";
import { IAddVacancy, IEditVacancy, IVacancy } from "./vacancyApi.types";

const vacancyApi = api.injectEndpoints({
  endpoints: (builder) => ({
    addVacancy: builder.mutation<IVacancy, IAddVacancy>({
      query: (body) => ({
        url: `/vacancy`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Vacancy"],
    }),
    getVacancyById: builder.query<IVacancy, number>({
      query: (id) => `/vacancy/${id}`,
      providesTags: ["Vacancy"],
    }),
    getAllVacancies: builder.query<IVacancy[], void>({
      query: () => "/vacancy",
      providesTags: ["Vacancy"],
    }),
    updateVacancy: builder.mutation<IVacancy, IEditVacancy>({
      query: ({ id, body }) => ({
        url: `/vacancy/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Vacancy"],
    }),
    deleteVacancy: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/vacancy/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Vacancy"],
    }),
  }),
  overrideExisting: false,
});

export const {
useAddVacancyMutation,
useGetAllVacanciesQuery,
useUpdateVacancyMutation,
useDeleteVacancyMutation,
useGetVacancyByIdQuery,
} = vacancyApi;
