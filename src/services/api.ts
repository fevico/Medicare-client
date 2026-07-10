import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({baseUrl: "http://localhost:3030/api"}),
  tagTypes: [],
  endpoints: (build) => ({
    getVotes: build.query({
      query: () => ({
        url: "",
        method: "GET"
      })
    }),

    triggerQuickVote: build.mutation({
      query: ({contestantId, electionId}) => ({
        url: "/votes/quick",
        method: "POST",
        body: {contestantId, electionId}
      })
    }),

    triggerQrVote: build.mutation({
      query: () => ({
        url: "/votes/quick",
        method: "POST"
      })
    }),

  })
})

export const {

} = apiSlice