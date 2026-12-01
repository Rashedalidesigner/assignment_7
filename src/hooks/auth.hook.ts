import { useMutation, useQuery } from "@tanstack/react-query";
import {userLogin} from "@/api"
import { getCurrentUser, logoutUser } from "@/lib/apiClient";

export const useLogin = ()=>{
    return useMutation({
        mutationFn:userLogin
    })
};

export const useLogout = ()=>{
    return useMutation({
        mutationFn:logoutUser
    })
};

export const useGetMe = ()=>{
    return useQuery({
        queryKey:["user"],
        queryFn:getCurrentUser,
        retry: false,
    })
}