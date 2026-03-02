import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export function getMatchGrade(score: number): 'A' | 'B' | 'C' | 'D' {
  if (score >= 85) return 'A'
  if (score >= 70) return 'B'
  if (score >= 50) return 'C'
  return 'D'
}

export function getMatchGradeColor(grade: 'A' | 'B' | 'C' | 'D'): string {
  const colors = {
    A: 'text-grade-a bg-grade-a/10',
    B: 'text-grade-b bg-grade-b/10',
    C: 'text-grade-c bg-grade-c/10',
    D: 'text-grade-d bg-grade-d/10',
  }
  return colors[grade]
}

export function getStageColor(stageName: string): string {
  const lowerStage = stageName.toLowerCase()
  if (lowerStage.includes('new')) return '#8b5cf6'
  if (lowerStage.includes('screen')) return '#3b82f6'
  if (lowerStage.includes('interview')) return '#0ea5e9'
  if (lowerStage.includes('offer')) return '#14b8a6'
  if (lowerStage.includes('hired')) return '#22c55e'
  if (lowerStage.includes('reject')) return '#ef4444'
  return '#6366f1'
}

export function calculateDaysOpen(date: Date | string): number {
  const start = new Date(date)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export function getDaysOpenColor(days: number): string {
  if (days > 60) return 'text-red-600 bg-red-50'
  if (days > 30) return 'text-amber-600 bg-amber-50'
  return 'text-green-600 bg-green-50'
}
