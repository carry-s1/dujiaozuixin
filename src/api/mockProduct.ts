const mockCategory = {
    id: 1,
    name: {
        'zh-CN': 'AI 工具',
        'en-US': 'AI Tools',
    },
    slug: 'ai-tools',
    icon: '',
    parent_id: 0,
    sort_order: 1,
}

export const mockProduct = {
    id: 1001,
    title: {
        'zh-CN': 'AI 助手月度会员',
        'en-US': 'AI Assistant Monthly Plan',
    },
    slug: 'mock-ai-helper',
    description: {
        'zh-CN': '用于 UI 调试的模拟商品，包含商品卡片、详情页、价格、标签、SKU 和库存展示。',
        'en-US': 'A mock product for UI editing with card, detail, price, tags, SKU, and stock states.',
    },
    content: {
        'zh-CN': `
            <h2>商品说明</h2>
            <p>这是一个本地开发环境的模拟商品，方便在没有后端数据时调整商品列表和详情页 UI。</p>
            <ul>
                <li>自动发货展示</li>
                <li>促销价和原价展示</li>
                <li>多 SKU 样式展示</li>
            </ul>
        `,
        'en-US': `
            <h2>Product details</h2>
            <p>This local mock product helps tune product list and detail UI without backend data.</p>
        `,
    },
    price_amount: '29.90',
    promotion_price_amount: '19.90',
    purchase_type: 'guest',
    fulfillment_type: 'auto',
    stock_status: 'in_stock',
    is_sold_out: false,
    auto_stock_available: 88,
    manual_stock_available: 0,
    max_purchase_quantity: 5,
    tags: ['热门', '自动发货', '本地模拟'],
    images: [
        '/home-giant-grid.png',
    ],
    category: mockCategory,
    skus: [
        {
            id: 1101,
            sku_code: 'monthly',
            spec_values: {
                'zh-CN': '月度会员',
                'en-US': 'Monthly',
            },
            price_amount: '29.90',
            promotion_price_amount: '19.90',
            is_active: true,
            auto_stock_available: 88,
            manual_stock_total: 0,
        },
        {
            id: 1102,
            sku_code: 'quarterly',
            spec_values: {
                'zh-CN': '季度会员',
                'en-US': 'Quarterly',
            },
            price_amount: '79.90',
            promotion_price_amount: '59.90',
            is_active: true,
            auto_stock_available: 32,
            manual_stock_total: 0,
        },
    ],
    member_prices: [],
    promotion_rules: [],
    manual_form_schema: {},
    payment_channel_ids: [],
    seo_meta: {},
}

export const mockProductListResponse = {
    data: {
        status_code: 0,
        msg: 'ok',
        data: [mockProduct],
        pagination: {
            page: 1,
            page_size: 12,
            total: 1,
            total_page: 1,
        },
    },
}

export const mockProductDetailResponse = {
    data: {
        status_code: 0,
        msg: 'ok',
        data: mockProduct,
    },
}

export const mockCategoryListResponse = {
    data: {
        status_code: 0,
        msg: 'ok',
        data: [mockCategory],
    },
}
