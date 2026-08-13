/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-21 15:48:16
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-04-15 14:58:56
 * @FilePath: \ssr-maxvision.com\utils\http.ts
 */
import type { AsyncData, UseFetchOptions } from 'nuxt/dist/app/composables'

type Methods = 'GET' | 'POST' | 'DELETE'

export interface IResultData<T> {
    code: number
    data: T
}

export interface IInterceptor extends
    Pick<UseFetchOptions<any>, 'onRequest' | 'onRequestError' | 'onResponse' | 'onResponseError'> { }

export interface IConfig {
    baseURL: any
    interceptor?: IInterceptor
}

export interface IOption<T> {
    url: string
    method?: Methods
    query?: any // query -> params
    body?: any
    options?: UseFetchOptions<T>
}

class Http {
    public baseURL: string
    public interceptor: IInterceptor

    constructor({ baseURL, interceptor }: IConfig) {
        this.baseURL = baseURL
        this.interceptor = interceptor as IInterceptor
    }

    request<T = any>({ url, method, query, body, options }: IOption<T>): Promise<T> {
        return new Promise((resolve, reject) => {
            const newOptions: UseFetchOptions<T> = {
                baseURL: this.baseURL,
                method,
                query,
                body,
                ...options,
                onRequest: this.interceptor?.onRequest,
                onRequestError: this.interceptor?.onRequestError,
                onResponse: this.interceptor?.onResponse,
                onResponseError: this.interceptor?.onResponseError
            }

            useFetch<T>(url, newOptions as any)
                .then(({ data, error }) => {
                    // res => { data:T, pending, refresh, error ... } => AsyncData
                    resolve(data as T)
                })
                .catch((error) => {
                    reject(error)
                })
        })
    }

    get<T = any>({ url, query, options }: IOption<T>) {
        return this.request<T>({ url, method: 'GET', query, options })
    }

    post<T = any>({ url, body, options }: IOption<T>) {
        return this.request<T>({ url, method: 'POST', body, options })
    }

    delete<T = any>({ url, query, options }: IOption<T>) {
        return this.request<T>({ url, method: 'DELETE', query, options })
    }
}

export default new Http({
    baseURL: "/api",
    interceptor: {
        onRequest: () => { },
        onResponse: () => { },
        onResponseError: () => { }
    }
})