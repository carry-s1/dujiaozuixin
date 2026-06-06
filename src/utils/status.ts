export type TranslateFn = (...args: any[]) => string

export const orderStatusLabel = (t: TranslateFn, status?: string) => {
  if (!status) return '-'
  const map: Record<string, string> = {
    pending_payment: t('order.status.pending_payment'),
    paid: t('order.status.paid'),
    fulfilling: t('order.status.fulfilling'),
    partially_delivered: t('order.status.partially_delivered'),
    partially_refunded: t('order.status.partially_refunded'),
    delivered: t('order.status.delivered'),
    completed: t('order.status.completed'),
    expired: t('order.status.expired'),
    canceled: t('order.status.canceled'),
    refunded: t('order.status.refunded'),
  }
  return map[status] || status
}

export const orderStatusClass = (status?: string) => {
  switch (status) {
    case 'pending_payment':
      return 'dv-order-status-badge dv-order-status-pending'
    case 'paid':
      return 'dv-order-status-badge dv-order-status-paid'
    case 'partially_delivered':
      return 'dv-order-status-badge dv-order-status-active'
    case 'partially_refunded':
      return 'dv-order-status-badge dv-order-status-muted'
    case 'fulfilling':
      return 'dv-order-status-badge dv-order-status-active'
    case 'delivered':
    case 'completed':
      return 'dv-order-status-badge dv-order-status-paid'
    case 'expired':
      return 'dv-order-status-badge dv-order-status-closed'
    case 'canceled':
      return 'dv-order-status-badge dv-order-status-closed'
    case 'refunded':
      return 'dv-order-status-badge dv-order-status-muted'
    default:
      return 'dv-order-status-badge dv-order-status-muted'
  }
}
