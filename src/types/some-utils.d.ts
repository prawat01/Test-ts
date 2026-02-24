declare module '@/utils/some-utils' {
  export function add(a: number, b: number): number
  export function formatUser(id: number, username: string, isActive: boolean, createdAt?: Date): {
    id: number
    username: string
    isActive: boolean
    createdAt?: Date
  }
}