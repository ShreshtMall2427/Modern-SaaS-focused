export interface ToolDefinition {
  name: string
  description: string
  parameters: Record<string, unknown>
}

export const appointmentTools: ToolDefinition[] = [
  {
    name: 'book_appointment',
    description: 'Book an appointment for a customer with the business',
    parameters: {
      type: 'object',
      properties: {
        customerName: { type: 'string', description: 'Customer full name' },
        customerPhone: { type: 'string', description: 'Customer phone number' },
        scheduledAt: { type: 'string', description: 'ISO 8601 timestamp for the appointment' },
        notes: { type: 'string', description: 'Optional details about the service requested' },
      },
      required: ['customerName', 'customerPhone', 'scheduledAt'],
    },
  },
  {
    name: 'check_availability',
    description: 'Check available time slots for booking an appointment',
    parameters: {
      type: 'object',
      properties: {
        date: { type: 'string', description: 'Date in YYYY-MM-DD format' },
      },
      required: ['date'],
    },
  },
]
