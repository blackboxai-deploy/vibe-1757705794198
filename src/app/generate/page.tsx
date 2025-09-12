'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface GenerationState {
  isGenerating: boolean
  progress: number
  status: string
  videoUrl: string | null
  error: string | null
}

export default function GeneratePage() {
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState('5')
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [generation, setGeneration] = useState<GenerationState>({
    isGenerating: false,
    progress: 0,
    status: '',
    videoUrl: null,
    error: null
  })

  const examplePrompts = [
    "A majestic eagle soaring over snow-capped mountains with golden sunlight",
    "Ocean waves crashing against a rocky cliff during a beautiful sunset",
    "A bustling cityscape at night with neon lights and traffic flowing",
    "A serene forest path with sunbeams filtering through tall trees",
    "A cozy cabin in the woods with smoke rising from the chimney",
    "Northern lights dancing across a starry sky over a frozen lake"
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setGeneration({
      isGenerating: true,
      progress: 0,
      status: 'Initializing video generation...',
      videoUrl: null,
      error: null
    })

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          duration: parseInt(duration),
          aspectRatio
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate video')
      }

      // Check if response is JSON or binary
      const contentType = response.headers.get('content-type')
      
      if (contentType?.includes('application/json')) {
        const data = await response.json()
        if (data.error) {
          throw new Error(data.error)
        }
        // Handle streaming response or immediate URL
        if (data.videoUrl) {
          setGeneration(prev => ({
            ...prev,
            isGenerating: false,
            progress: 100,
            status: 'Video generated successfully!',
            videoUrl: data.videoUrl
          }))
        }
      } else {
        // Handle binary video response
        const blob = await response.blob()
        const videoUrl = URL.createObjectURL(blob)
        
        setGeneration(prev => ({
          ...prev,
          isGenerating: false,
          progress: 100,
          status: 'Video generated successfully!',
          videoUrl
        }))
      }
      
    } catch (error) {
      console.error('Generation error:', error)
      setGeneration(prev => ({
        ...prev,
        isGenerating: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred'
      }))
    }
  }

  const handleDownload = () => {
    if (!generation.videoUrl) return
    
    const a = document.createElement('a')
    a.href = generation.videoUrl
    a.download = `ai-video-${Date.now()}.mp4`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const selectPrompt = (selectedPrompt: string) => {
    setPrompt(selectedPrompt)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI Video Generator
              </h1>
            </Link>
            <Badge variant="secondary" className="bg-purple-900/30 text-purple-300 border-purple-600">
              Video Generator
            </Badge>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-purple-400">Create Your Video</CardTitle>
                <CardDescription className="text-slate-400">
                  Describe the video you want to generate using natural language
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Video Description
                  </label>
                  <Textarea
                    placeholder="Describe the video you want to create in detail..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={4}
                    className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500"
                    maxLength={500}
                  />
                  <div className="text-right text-sm text-slate-500 mt-1">
                    {prompt.length}/500 characters
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Duration
                    </label>
                    <Select value={duration} onValueChange={setDuration}>
                      <SelectTrigger className="bg-slate-900/50 border-slate-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 seconds</SelectItem>
                        <SelectItem value="5">5 seconds</SelectItem>
                        <SelectItem value="8">8 seconds</SelectItem>
                        <SelectItem value="10">10 seconds</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Aspect Ratio
                    </label>
                    <Select value={aspectRatio} onValueChange={setAspectRatio}>
                      <SelectTrigger className="bg-slate-900/50 border-slate-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                        <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                        <SelectItem value="1:1">1:1 (Square)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || generation.isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-6"
                  size="lg"
                >
                  {generation.isGenerating ? 'Generating Video...' : 'Generate Video'}
                </Button>
              </CardContent>
            </Card>

            {/* Example Prompts */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-pink-400">Example Prompts</CardTitle>
                <CardDescription className="text-slate-400">
                  Click on any example to use it as your prompt
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {examplePrompts.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => selectPrompt(example)}
                      className="w-full text-left p-3 rounded-lg bg-slate-900/30 hover:bg-slate-900/50 border border-slate-700 hover:border-slate-600 transition-colors text-slate-300 text-sm"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            {/* Generation Progress */}
            {generation.isGenerating && (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-blue-400">Generating Video</CardTitle>
                  <CardDescription className="text-slate-400">
                    {generation.status}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={generation.progress} className="w-full" />
                  <p className="text-sm text-slate-500 mt-2 text-center">
                    This may take a few minutes...
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Error Display */}
            {generation.error && (
              <Alert className="border-red-800 bg-red-900/20">
                <AlertDescription className="text-red-300">
                  {generation.error}
                </AlertDescription>
              </Alert>
            )}

            {/* Generated Video */}
            {generation.videoUrl && (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-green-400">Generated Video</CardTitle>
                  <CardDescription className="text-slate-400">
                    Your video has been generated successfully
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden">
                    <video
                      src={generation.videoUrl}
                      controls
                      className="w-full h-full"
                      poster="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjMWUyOTNiIi8+Cjx0ZXh0IHg9IjE2MCIgeT0iOTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0YTNiOCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGxheWluZyBHZW5lcmF0ZWQgVmlkZW88L3RleHQ+Cjwvc3ZnPgo="
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleDownload}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      Download Video
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setGeneration({ isGenerating: false, progress: 0, status: '', videoUrl: null, error: null })}
                      className="border-slate-600 text-slate-300 hover:bg-slate-800"
                    >
                      Generate Another
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Placeholder when no generation */}
            {!generation.isGenerating && !generation.videoUrl && !generation.error && (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="flex items-center justify-center h-64">
                  <div className="text-center text-slate-500">
                    <div className="w-16 h-16 mx-auto mb-4 bg-slate-700 rounded-lg flex items-center justify-center">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM5 8a1 1 0 011-1h1a1 1 0 010 2H6a1 1 0 01-1-1zm6 1a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1z" />
                      </svg>
                    </div>
                    <p className="text-lg font-medium mb-2">No video generated yet</p>
                    <p className="text-sm">Enter a prompt and click "Generate Video" to create your first video</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}