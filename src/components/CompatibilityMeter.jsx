import React from 'react'

const CompatibilityMeter = ({ score, size = 'md' }) => {
  const getColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 75) return 'text-accent'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getBackgroundColor = (score) => {
    if (score >= 90) return 'bg-green-100'
    if (score >= 75) return 'bg-orange-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  const circumference = 2 * Math.PI * 45
  const strokeDasharray = `${(score / 100) * circumference} ${circumference}`

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  }

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  }

  return (
    <div className={`relative ${sizeClasses[size]}`}>
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-border"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeDasharray={strokeDasharray}
          strokeLinecap="round"
          className={getColor(score)}
          style={{
            transition: 'stroke-dasharray 1s ease-in-out'
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-bold ${getColor(score)} ${textSizes[size]}`}>
          {score}%
        </span>
        <span className={`text-muted-foreground ${textSizes[size]} leading-none`}>
          match
        </span>
      </div>
    </div>
  )
}

export default CompatibilityMeter