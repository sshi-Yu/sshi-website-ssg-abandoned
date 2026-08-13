import { WatchSource } from "nuxt/dist/app/compat/capi";

export class CustomRequest {

    constructor(
        private readonly baseUrl_server: string,
        private readonly baseUrl_client: string = "/api",
    ) { }


    private async fetch<ParamT, QueryT, DataT, ResT>(
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        options?: UseFetchOptions<ParamT, QueryT, DataT>
    ): Promise<RespT<ResT>> {
        //@ts-ignore
        return await $fetch(url.toString(), { ...options, onRequestError: this.onReqError, onResponseError: this.onResError });
    }

    private handlePrefix(t: "server" | "client"): string | undefined {
        if (t === "server") return this.baseUrl_server;
        if (t === "client") return this.baseUrl_client;
    }

    public client<ParamT, QueryT, DataT, ResT>({
        url,
        params,
        query,
        body,
        options
    }: {
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        params?: ParamT,
        query?: QueryT,
        body?: DataT,
        options?: UseFetchOptions<ParamT, QueryT, DataT>
    }) {
        const context = "client";
        return {
            get: async () => this.get<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            post: async () => this.post<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            put: async () => this.put<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            delete: async () => this.delete<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            patch: async () => this.patch<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body })
        }
    };

    public server<ParamT, QueryT, DataT, ResT>({
        url,
        params,
        query,
        body,
        options
    }: {
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        params?: ParamT,
        query?: QueryT,
        body?: DataT,
        options?: UseFetchOptions<ParamT, QueryT, DataT>
    }) {
        const context = "server";
        return {
            get: async () => await this.get<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            post: async () => await this.post<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            put: async () => await this.put<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            delete: async () => await this.delete<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body }),
            patch: async () => await this.patch<ParamT, QueryT, DataT, ResT>(context, url, { ...options, params, query, body })
        }
    };

    private onReqError(e: any) {
        console.log(e);

    }

    private onResError(e: any) {
        if (e.error) { // e.error存在时 代表抛出错误,后台未响应数据
            console.error(e.error);
        } else {// 后台抛出异常，响应了异常数据
            if (e.response._data.data) {
                return Promise.reject(e.response._data.data ?? e.error);
            }
        }

    }

    private async get<P, Q, D, ResT>(
        context: "client" | "server",
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        options?: UseFetchOptions<P, Q, D>
    ): Promise<RespT<ResT>> {
        return await this.fetch(
            this.handlePrefix(context)! + url,
            { ...options, method: HttpMethod.GET }
        );
    }

    private async post<P, Q, D, ResT>(
        context: "client" | "server",
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        options?: UseFetchOptions<P, Q, D>
    ): Promise<RespT<ResT>> {
        return await this.fetch(
            this.handlePrefix(context)! + url,
            { ...options, method: HttpMethod.POST }
        );
    }

    private async put<P, Q, D, ResT>(
        context: "client" | "server",
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        options?: UseFetchOptions<P, Q, D>
    ): Promise<RespT<ResT>> {
        return await this.fetch(
            this.handlePrefix(context)! + url,
            { ...options, method: HttpMethod.PUT, }
        );
    }

    private async delete<P, Q, D, ResT>(
        context: "client" | "server",
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        options?: UseFetchOptions<P, Q, D>
    ): Promise<RespT<ResT>> {
        return await this.fetch(
            this.handlePrefix(context)! + url,
            { ...options, method: HttpMethod.DELETE, }
        );
    }

    private async patch<P, Q, D, ResT>(
        context: "client" | "server",
        url: string | Request | Ref<string | Request> | (() => string) | Request,
        options?: UseFetchOptions<P, Q, D>
    ): Promise<RespT<ResT>> {
        return await this.fetch(
            this.handlePrefix(context)! + url,
            { ...options, method: HttpMethod.PATCH, }
        );
    }
}

enum HttpMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE",
    PATCH = "PATCH"
}

type UseFetchOptions<ParamT, QueryT, DataT> = {
    key?: string
    method?: string
    query?: QueryT
    params?: ParamT
    body?: RequestInit['body'] | Record<string, any> | DataT
    headers?: { key: string, value: string }[]
    baseURL?: string
    server?: boolean
    lazy?: boolean
    immediate?: boolean
    default?: () => DataT
    transform?: (input: DataT) => DataT
    pick?: string[]
    watch?: WatchSource[],
}

export interface RespT<T> {
    success: boolean,
    msg: string,
    data: T,
    code: number,
    timestamp: number
}