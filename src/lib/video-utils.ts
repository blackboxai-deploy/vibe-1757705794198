/**
 * Utility functions for video handling and processing
 */

export interface VideoGenerationOptions {
  prompt: string
  duration: number
  aspectRatio: string
}

export interface VideoGenerationResult {
  success: boolean
  videoUrl?: string
  error?: string
}

/**
 * Validates video generation parameters
 */
export function validateVideoParams(options: Partial<VideoGenerationOptions>): string | null {
  if (!options.prompt || typeof options.prompt !== 'string' || options.prompt.trim().length === 0) {
    return 'Prompt is required and must be a non-empty string'
  }

  if (options.prompt.length > 500) {
    return 'Prompt must be 500 characters or less'
  }

  if (options.duration && (options.duration < 1 || options.duration > 30)) {
    return 'Duration must be between 1 and 30 seconds'
  }

  const validAspectRatios = ['16:9', '9:16', '1:1', '4:3']
  if (options.aspectRatio && !validAspectRatios.includes(options.aspectRatio)) {
    return 'Invalid aspect ratio. Must be one of: ' + validAspectRatios.join(', ')
  }

  return null
}

/**
 * Formats duration for display
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`
  }
  
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  
  if (remainingSeconds === 0) {
    return `${minutes}m`
  }
  
  return `${minutes}m ${remainingSeconds}s`
}

/**
 * Gets aspect ratio dimensions for display
 */
export function getAspectRatioDimensions(aspectRatio: string): { width: number; height: number } {
  const ratioMap: Record<string, { width: number; height: number }> = {
    '16:9': { width: 16, height: 9 },
    '9:16': { width: 9, height: 16 },
    '1:1': { width: 1, height: 1 },
    '4:3': { width: 4, height: 3 }
  }
  
  return ratioMap[aspectRatio] || ratioMap['16:9']
}

/**
 * Creates a download link for a video blob
 */
export function downloadVideo(videoUrl: string, filename?: string): void {
  const link = document.createElement('a')
  link.href = videoUrl
  link.download = filename || `ai-video-${Date.now()}.mp4`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Converts a blob to a data URL
 */
export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('Failed to read blob'))
    reader.readAsDataURL(blob)
  })
}

/**
 * Validates video file format
 */
export function isValidVideoFormat(file: File): boolean {
  const validFormats = [
    'video/mp4',
    'video/mpeg',
    'video/quicktime',
    'video/x-msvideo', // AVI
    'video/webm'
  ]
  
  return validFormats.includes(file.type)
}

/**
 * Gets video file size in a human-readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Generates example prompts for video generation
 */
export function getExamplePrompts(): string[] {
  return [
    "A majestic eagle soaring over snow-capped mountains with golden sunlight",
    "Ocean waves crashing against a rocky cliff during a beautiful sunset", 
    "A bustling cityscape at night with neon lights and traffic flowing",
    "A serene forest path with sunbeams filtering through tall trees",
    "A cozy cabin in the woods with smoke rising from the chimney",
    "Northern lights dancing across a starry sky over a frozen lake",
    "A butterfly landing on a blooming flower in slow motion",
    "Rain drops falling on a calm lake surface creating ripples",
    "A vintage car driving down a winding mountain road",
    "Fireflies glowing in a dark forest at twilight"
  ]
}

/**
 * Enhances a user prompt for better video generation
 */
export function enhancePrompt(prompt: string, duration: number, aspectRatio: string): string {
  const baseEnhancement = "Create a high-quality, cinematic video:"
  const qualityTerms = "The video should be visually stunning with smooth camera movements, professional lighting, and rich details."
  const technicalSpecs = `Duration: ${duration} seconds, aspect ratio: ${aspectRatio}.`
  
  return `${baseEnhancement} ${prompt.trim()}. ${qualityTerms} ${technicalSpecs}`
}

/**
 * Checks if a URL is a valid video URL
 */
export function isValidVideoUrl(url: string): boolean {
  try {
    const urlObj = new URL(url)
    const pathname = urlObj.pathname.toLowerCase()
    
    return pathname.endsWith('.mp4') || 
           pathname.endsWith('.mpeg') || 
           pathname.endsWith('.mov') ||
           pathname.endsWith('.avi') ||
           pathname.endsWith('.webm') ||
           url.startsWith('blob:')
  } catch {
    return false
  }
}