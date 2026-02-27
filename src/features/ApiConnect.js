import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiKey from "@/server/constant";

export const ApiConnect = createApi({
  reducerPath: "ApiConnect",
  baseQuery: fetchBaseQuery({ baseUrl: `${ApiKey}` }),
  headers: {
    "Content-Type": "application/json",
     Accept: "application/json",
     credentials: "include",
  },
  endpoints: (builder) => ({
    login : builder.mutation({
      query: (credentials) => ({
        url: "/users/login",
        method: "POST",
        body: credentials,
      })
    }),
    logout : builder.mutation({
      query: (credentials) => ({
        url: "/users/logout",
        method: "POST",
        body: credentials,
      })
    }),
    getProducts: builder.query({
      query: () => "/products",
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation, useGetProductsQuery } = ApiConnect;