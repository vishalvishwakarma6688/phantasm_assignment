import { apiSlice } from "./apiSlice";

export const userApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        // ============================
        // GET USERS (with pagination, search, filter)
        // ============================
        getUsers: builder.query({
            query: ({ page = 1, limit = 10, search = "", role = "" }) => {
                let queryString = `/users?_page=${page}&_limit=${limit}`;

                if (search) queryString += `&q=${search}`;
                if (role) queryString += `&role=${role}`;

                return {
                    url: queryString,
                    method: "GET",
                };
            },

            // Transform response: return data + total count
            transformResponse: (response, meta) => {
                const totalCount = meta?.response?.headers?.get("X-Total-Count");

                return {
                    data: Array.isArray(response) ? response : [],
                    total: totalCount ? Number(totalCount) : response.length,
                };
            },

            // Correct tags for caching
            providesTags: (result) => {
                if (!result || !result.data) return [{ type: "Users", id: "LIST" }];

                return [
                    { type: "Users", id: "LIST" },
                    ...result.data.map((user) => ({ type: "Users", id: user.id })),
                ];
            },
        }),

        // ============================
        // CREATE USER
        // ============================
        createUser: builder.mutation({
            query: (newUser) => ({
                url: "/users",
                method: "POST",
                body: newUser,
            }),

            // Invalidate list to refetch instantly
            invalidatesTags: [{ type: "Users", id: "LIST" }],
        }),

        // ============================
        // GET USER BY ID
        // ============================
        getUserById: builder.query({
            query: (id) => `/users/${id}`,
            providesTags: (result, error, id) => [{ type: "Users", id }],
        }),

        // ============================
        // UPDATE USER
        // ============================
        updateUser: builder.mutation({
            query: ({ id, ...updateData }) => ({
                url: `/users/${id}`,
                method: "PUT",
                body: updateData,
            }),

            // Invalidate both single user & list
            invalidatesTags: (result, error, { id }) => [
                { type: "Users", id },
                { type: "Users", id: "LIST" },
            ],
        }),

        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/users/${id}`,
                method: "DELETE",
            }),

            // Optimistic update: remove instantly
            async onQueryStarted(id, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    userApi.util.updateQueryData("getUsers",
                        // Wildcard to update ALL getUsers cached queries
                        any => true,
                        (draft) => {
                            draft.data = draft.data.filter((user) => user.id !== id);
                        }
                    )
                );

                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo(); // rollback on error
                }
            },

            invalidatesTags: [
                { type: "Users", id: "LIST" },
            ],
        }),


    }),
});

export const {
    useGetUsersQuery,
    useCreateUserMutation,
    useGetUserByIdQuery,
    useUpdateUserMutation,
    useDeleteUserMutation
} = userApi;
