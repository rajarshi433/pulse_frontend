import { AxiosRequestConfig } from "axios";
import { apiClient } from "./api-client";

type ApiRequestOptions<TBody = unknown> = AxiosRequestConfig & {
    data?: TBody;
};

export async function apiRequest<TResponse = unknown, TBody = unknown>(
    options: ApiRequestOptions<TBody>,
): Promise<TResponse> {
    const response = await apiClient(options);
    return response.data;
}
