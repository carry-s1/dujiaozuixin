import { api } from './client'
import {
    mockCategoryListResponse,
    mockProductDetailResponse,
    mockProductListResponse,
} from './mockProduct'

const withDevFallback = async <T>(request: Promise<T>, fallback: T): Promise<T> => {
    try {
        return await request
    } catch (error) {
        if (import.meta.env.DEV) {
            console.warn('Using local mock API response:', error)
            return fallback
        }
        throw error
    }
}

export const productAPI = {
    list: (params?: any) => withDevFallback(api.get('/public/products', { params }), mockProductListResponse),
    detail: (slug: string) => withDevFallback(api.get(`/public/products/${slug}`), mockProductDetailResponse),
}

export const postAPI = {
    list: (params?: any) => api.get('/public/posts', { params }),
    detail: (slug: string) => api.get(`/public/posts/${slug}`),
}

export const bannerAPI = {
    list: (params?: any) => api.get('/public/banners', { params }),
}

export const categoryAPI = {
    list: (params?: any) => withDevFallback(api.get('/public/categories', { params }), mockCategoryListResponse),
}

export const memberLevelAPI = {
    list: () => api.get('/public/member-levels'),
}
