export type ClientStatus = "green" | "yellow" | "red"

export interface Client {
  id: string
  name: string
  amount: number
  lastDate: Date
  status: ClientStatus
  notes: string
}

export interface Transaction {
  id: string
  clientId: string
  type: "debt" | "payment"
  amount: number
  description?: string
  date: Date
}
