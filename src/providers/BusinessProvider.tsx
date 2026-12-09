'use client'

import React, { createContext, useContext, ReactNode } from 'react'

interface BusinessContextType {
  businessId?: string | null
}

const BusinessContext = createContext<BusinessContextType>({})

export function BusinessProvider({
  children,
  businessId,
}: {
  children: ReactNode
  businessId?: string | null
}) {
  return (
    <BusinessContext.Provider value={{ businessId }}>
      {children}
    </BusinessContext.Provider>
  )
}

export function useBusiness() {
  return useContext(BusinessContext)
}

export default BusinessProvider
