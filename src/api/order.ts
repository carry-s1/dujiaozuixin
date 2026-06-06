import { userApi } from './client'
import type { CreatePaymentPayload } from './types'
import {
    createMockCreateAndPayResponse,
    createMockOrderDetailResponse,
    createMockPaymentResponse,
    createMockPreviewResponse,
    mockPaymentChannelsResponse,
} from './mockPayment'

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

export const userOrderAPI = {
    preview: (data: any) => withDevFallback(userApi.post('/orders/preview', data), createMockPreviewResponse(data)),
    getPaymentChannels: (data: any) => withDevFallback(userApi.post('/order/payment-channels', data), mockPaymentChannelsResponse),
    create: (data: any) => userApi.post('/orders', data),
    createAndPay: (data: any) => withDevFallback(userApi.post('/orders/create-and-pay', data), createMockCreateAndPayResponse(data)),
    list: (params?: any) => userApi.get('/orders', { params }),
    detail: (orderNo: string, options?: any) => withDevFallback(userApi.get(`/orders/${encodeURIComponent(orderNo)}`, options), createMockOrderDetailResponse(orderNo)),
    cancel: (orderNo: string) => userApi.post(`/orders/${encodeURIComponent(orderNo)}/cancel`),
    downloadFulfillment: (orderNo: string) => userApi.get(`/orders/${encodeURIComponent(orderNo)}/fulfillment/download`, { blob: true }),
}

export const guestOrderAPI = {
    preview: (data: any) => withDevFallback(userApi.post('/guest/orders/preview', data), createMockPreviewResponse(data)),
    create: (data: any) => userApi.post('/guest/orders', data),
    createAndPay: (data: any) => withDevFallback(userApi.post('/guest/orders/create-and-pay', data), createMockCreateAndPayResponse(data)),
    list: (params: any) => userApi.get('/guest/orders', { params }),
    detail: (orderNo: string, params: any, options?: any) => withDevFallback(userApi.get(`/guest/orders/${encodeURIComponent(orderNo)}`, { params, ...(options || {}) }), createMockOrderDetailResponse(orderNo)),
    downloadFulfillment: (orderNo: string, params: any) => userApi.get(`/guest/orders/${encodeURIComponent(orderNo)}/fulfillment/download`, { params, blob: true }),
    createPayment: (data: any) => withDevFallback(userApi.post('/guest/payments', data), createMockPaymentResponse(data)),
    capturePayment: (id: number, data: any) => userApi.post(`/guest/payments/${id}/capture`, data),
    latestPayment: (params: any) => withDevFallback(userApi.get('/guest/payments/latest', { params, silentBusinessError: true }), createMockPaymentResponse(params)),
}

export const paymentAPI = {
    create: (data: CreatePaymentPayload) => withDevFallback(userApi.post('/payments', data), createMockPaymentResponse(data)),
    capture: (id: number) => userApi.post(`/payments/${id}/capture`),
    latest: (params: any) => withDevFallback(userApi.get('/payments/latest', { params, silentBusinessError: true }), createMockPaymentResponse(params)),
}
