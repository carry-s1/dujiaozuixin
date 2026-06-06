<template>
  <div class="home-page min-h-screen theme-page">
    <main class="dv-home-page px-0 pb-0 pt-0">
      <section class="dv-ai-shell mx-auto w-full overflow-hidden bg-black">
        <div class="dv-ai-hero relative">
          <img class="dv-ai-bg" src="/home-giant-grid.png" alt="" aria-hidden="true" />
          <div class="dv-ai-shade" aria-hidden="true"></div>

          <div class="dv-ai-stage relative z-10 mx-auto grid w-full max-w-[1480px] items-start gap-8 px-6 sm:px-10 lg:grid-cols-[0.42fr_0.58fr] lg:px-14">
            <section class="dv-ai-copy max-w-[470px]">
              <router-link :to="heroNoticePath" class="dv-hero-notice mb-5 inline-flex max-w-full items-center gap-3 text-sm font-semibold text-white/85">
                <span class="dv-hero-notice-label" aria-hidden="true"></span>
                <span class="dv-hero-notice-text">{{ heroNoticeText }}</span>
              </router-link>
              <div class="mb-5 text-sm font-semibold tracking-[0.24em] text-white/85">
                稳定 · 高效 · 安全
              </div>

              <h1 class="dv-ai-title text-5xl font-black leading-[0.96] text-white sm:text-6xl lg:text-[5.25rem]">
                跨越订阅<br />门槛
              </h1>

              <p class="dv-ai-subtitle mt-5 max-w-md text-base font-semibold leading-7 text-white/82">
                一站接入全球优质 AI 服务<br />
                让订阅开通更稳定、更高效
              </p>

              <div class="mt-7 grid max-w-md grid-cols-3 gap-3">
                <div v-for="stat in heroStats" :key="stat.label" class="dv-ai-stat">
                  <div class="dv-ai-stat-icon">{{ stat.icon }}</div>
                  <div>
                    <strong>{{ stat.value }}</strong>
                    <span>{{ stat.label }}</span>
                  </div>
                </div>
              </div>

              <div v-if="false" class="mt-7 flex flex-wrap gap-4">
                <router-link to="/products" class="dv-ai-primary inline-flex min-h-12 min-w-36 items-center justify-center border border-white/22 bg-transparent px-7 text-xs font-black tracking-[0.12em] text-white/90">
                  立即选购
                </router-link>
                <router-link to="/products" class="dv-ai-secondary inline-flex min-h-12 min-w-36 items-center justify-center border border-white/22 bg-black/35 px-7 text-xs font-black tracking-[0.12em] text-white/78">
                  了解更多
                  <span class="ml-2">→</span>
                </router-link>
              </div>
            </section>

            <aside class="dv-ai-service ml-auto hidden w-[214px] border p-5 backdrop-blur-sm lg:block">
              <h2 class="mb-4 text-sm font-black text-white/86">平台优势</h2>
              <div class="space-y-3">
                <div v-for="item in serviceItems" :key="item.title" class="flex gap-3 border-b border-white/6 pb-3 last:border-b-0 last:pb-0">
                  <div class="dv-service-icon">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path :d="item.icon" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-xs font-bold text-white/82">{{ item.title }}</div>
                    <p class="mt-1 text-[10px] leading-4 text-white/38">{{ item.desc }}</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <div class="dv-ai-products relative z-20 mx-auto max-w-[1248px] px-6 pb-8">
            <div class="mb-4 flex items-center justify-center gap-4">
              <span class="h-px w-16 bg-white/20"></span>
              <h2 class="text-lg font-black tracking-[0.12em] text-white">热门产品</h2>
              <span class="h-px w-16 bg-white/20"></span>
            </div>

            <div v-if="visibleProducts.length > 0" class="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
              <ProductCard
                v-for="(product, idx) in visibleProducts"
                :key="product.id"
                :product="product"
                :index="idx"
                :animation-step="45"
                variant="showcase"
                @click="goToProduct"
                @quick-buy="goToProduct(product.slug)"
              />
            </div>

            <div v-else class="border border-dashed border-white/14 py-12 text-center text-sm tracking-[0.18em] text-white/38">
              {{ t('home.featured.empty') }}
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '../stores/app'
import { postAPI, productAPI } from '../api'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()
const { t } = useI18n()
const appStore = useAppStore()

const products = ref<any[]>([])
const latestNotice = ref<any>(null)

const heroStats = [
  { icon: '♙', value: '10K+', label: '服务用户' },
  { icon: '◇', value: '99.9%', label: '稳定运行' },
  { icon: '◷', value: '24/7', label: '在线支持' },
]

const serviceItems = [
  { icon: 'M12 3.75 19.25 7v5.45c0 4.45-3.02 7.18-7.25 8.05-4.23-.87-7.25-3.6-7.25-8.05V7L12 3.75Z M9 12.2l1.75 1.75L15.4 9.3', title: '稳定可靠', desc: '多节点监控，响应可控' },
  { icon: 'M4.75 7.25h14.5v10.5H4.75V7.25Z M7.5 5.25h9 M8 11.5h8 M8 14.5h5.2', title: '自动发货', desc: '购买开通，快速交付' },
  { icon: 'M12 4.5 18.5 8.25v7.5L12 19.5l-6.5-3.75v-7.5L12 4.5Z M12 8.25v7.5 M8.75 10.1 12 12l3.25-1.9', title: '安全保障', desc: '订单支付，原版逻辑' },
  { icon: 'M7.25 12.5a4.75 4.75 0 0 1 9.5 0v2.25a2.5 2.5 0 0 1-2.5 2.5H13 M6.25 12.75h2v4h-2a1.5 1.5 0 0 1-1.5-1.5v-1a1.5 1.5 0 0 1 1.5-1.5Z M17.75 12.75h-2v4h2a1.5 1.5 0 0 0 1.5-1.5v-1a1.5 1.5 0 0 0-1.5-1.5Z', title: '售后无忧', desc: '7x24 小时服务支持' },
]

const visibleProducts = computed(() => products.value.slice(0, 5))

const resolveLocalizedText = (value: any) => {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[appStore.locale] || value['zh-CN'] || value['en-US'] || ''
}

const contactFallback = computed(() => {
  const contact = appStore.config?.contact || {}
  return String(contact.telegram || contact.whatsapp || contact.email || '').trim()
})

const heroNoticeText = computed(() => {
  const title = resolveLocalizedText(latestNotice.value?.title)
  const summary = resolveLocalizedText(latestNotice.value?.summary)
  return title || summary || contactFallback.value || '稳定 · 高效 · 安全'
})

const heroNoticePath = computed(() => {
  const slug = String(latestNotice.value?.slug || '').trim()
  return slug ? `/blog/${slug}` : '/notice'
})

const goToProduct = (slug: string) => {
  router.push(`/products/${slug}`)
}

const loadFeaturedProducts = async () => {
  try {
    const response = await productAPI.list({ page: 1, page_size: 8 })
    products.value = response.data.data || []
  } catch (error) {
    console.error('Failed to load products:', error)
  }
}

const loadLatestNotice = async () => {
  try {
    const response = await postAPI.list({ type: 'notice', page: 1, page_size: 1 })
    latestNotice.value = response.data.data?.[0] || null
  } catch (error) {
    console.error('Failed to load latest notice:', error)
  }
}

onMounted(() => {
  loadFeaturedProducts()
  loadLatestNotice()
})
</script>
