export type TicketStatus = 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'
export type Ticket = {
  id: number
  title: string
  description: string
  status: TicketStatus
  category: string | null
  priority: string | null
  createdByEmail: string
  assignedTeam: string | null
  createdAt: string
  assignedAt: string | null
  resolvedAt: string | null
  closedAt: string | null
}

export type Summary = {
  totalTickets: number
  openTickets: number
  assignedTickets: number
  inProgressTickets: number
  resolvedTickets: number
  closedTickets: number
  reopenedTickets: number
  averageResolutionHours: number
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export async function request<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with ${response.status}`)
  }

  return response.status === 204 ? (undefined as T) : response.json()
}

export async function login(email: string, password: string) {
  return request<{ token: string; email: string; name?: string; role?: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export async function register(name: string, email: string, password: string) {
  return request<{ userId: number; name: string; email: string; role: string; message: string; token?: string | null }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
}

export function getTickets(token: string) {
  return request<Ticket[]>('/api/tickets/mine', {}, token)
}

export function getSummary(token: string) {
  return request<Summary>('/api/dashboard/summary', {}, token)
}

export function createTicket(token: string, title: string, description: string) {
  return request<Ticket>('/api/tickets', {
    method: 'POST',
    body: JSON.stringify({ title, description }),
  }, token)
}

export function assignTicket(token: string, id: number, team: string) {
  return request<Ticket>(`/api/tickets/${id}/assign`, {
    method: 'PUT',
    body: JSON.stringify({ team }),
  }, token)
}

export function updateStatus(token: string, id: number, status: TicketStatus) {
  return request<Ticket>(`/api/tickets/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }, token)
}

export function addComment(token: string, id: number, content: string) {
  return request(`/api/tickets/${id}/comments`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  }, token)
}
