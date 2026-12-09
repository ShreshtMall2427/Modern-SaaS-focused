export interface WidgetSettings {
  businessId: string
  themeColor?: string
  position?: 'bottom-right' | 'bottom-left'
  greeting?: string
}

export async function getWidgetConfig(businessId: string): Promise<WidgetSettings | null> {
  if (!businessId) return null
  return {
    businessId,
    themeColor: '#0d7377',
    position: 'bottom-right',
    greeting: 'Hi! How can I help you today?',
  }
}