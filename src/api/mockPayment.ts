export const mockPaymentChannel = {
    id: 9001,
    name: '模拟支付宝',
    provider_type: 'epay',
    channel_type: 'alipay',
    icon: '',
    fee_rate: '0',
    fixed_fee: '0',
    min_amount: '0',
    max_amount: '999999',
    hide_amount_out_range: false,
    is_active: true,
}

export const mockPaymentChannelsResponse = {
    data: {
        status_code: 0,
        msg: 'ok',
        data: [mockPaymentChannel],
    },
}

export const mockConfigResponse = {
    data: {
        status_code: 0,
        msg: 'ok',
        data: {
            site_name: 'Dujiao-Next',
            template_mode: 'grid',
            currency: 'CNY',
            wallet_only_payment: false,
            payment_channels: [mockPaymentChannel],
            captcha: {
                provider: 'none',
                scenes: {
                    guest_create_order: false,
                },
            },
            contact: {},
            seo: {},
            scripts: {},
        },
    },
}

export const createMockPreviewResponse = (data: any = {}) => {
    const amount = String(data?.amount || data?.total_amount || '29.90')
    return {
        data: {
            status_code: 0,
            msg: 'ok',
            data: {
                currency: 'CNY',
                original_amount: amount,
                discount_amount: '0',
                promotion_discount_amount: '0',
                member_discount_amount: '0',
                total_amount: amount,
                payment_channels: [mockPaymentChannel],
            },
        },
    }
}

const mockOrderNo = 'MOCK202606040001'

export const createMockPaymentResult = (data: any = {}) => {
    const orderNo = String(data?.order_no || mockOrderNo)
    const channelId = Number(data?.channel_id || mockPaymentChannel.id)
    const amount = String(data?.amount || data?.total_amount || '29.90')
    return {
        payment_id: 99001,
        order_no: orderNo,
        channel_id: channelId,
        channel_name: mockPaymentChannel.name,
        provider_type: mockPaymentChannel.provider_type,
        channel_type: mockPaymentChannel.channel_type,
        interaction_mode: 'qr',
        amount,
        currency: 'CNY',
        fee_rate: '0',
        fixed_fee: '0',
        fee_amount: '0',
        wallet_paid_amount: '0',
        online_pay_amount: amount,
        pay_url: `https://example.com/mock-pay?order_no=${encodeURIComponent(orderNo)}`,
        qr_code: `mock-payment:${orderNo}:${amount}`,
        expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    }
}

export const createMockOrderData = (orderNo = mockOrderNo) => ({
    order_no: orderNo,
    status: 'pending_payment',
    currency: 'CNY',
    total_amount: '29.90',
    payable_amount: '29.90',
    original_amount: '29.90',
    discount_amount: '0',
    promotion_discount_amount: '0',
    member_discount_amount: '0',
    allowed_payment_channel_ids: [mockPaymentChannel.id],
    expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    items: [
        {
            product_id: 1001,
            product_title: {
                'zh-CN': 'AI 助手月度会员',
                'en-US': 'AI Assistant Monthly Plan',
            },
            product_image: '/home-giant-grid.png',
            sku_id: 1101,
            sku_code: 'monthly',
            sku_spec_values: {
                'zh-CN': '月度会员',
                'en-US': 'Monthly',
            },
            quantity: 1,
            price_amount: '29.90',
            fulfillment_type: 'auto',
        },
    ],
})

export const createMockCreateAndPayResponse = (data: any = {}) => {
    const orderNo = String(data?.order_no || mockOrderNo)
    return {
        data: {
            status_code: 0,
            msg: 'ok',
            data: {
                order_no: orderNo,
                order: createMockOrderData(orderNo),
                payment: createMockPaymentResult({ ...data, order_no: orderNo }),
            },
        },
    }
}

export const createMockOrderDetailResponse = (orderNo = mockOrderNo) => ({
    data: {
        status_code: 0,
        msg: 'ok',
        data: createMockOrderData(orderNo),
    },
})

export const createMockPaymentResponse = (data: any = {}) => ({
    data: {
        status_code: 0,
        msg: 'ok',
        data: createMockPaymentResult(data),
    },
})
