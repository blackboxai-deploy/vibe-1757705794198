import { NextRequest, NextResponse } from 'next/server'

interface VideoRequest {
  prompt: string
  duration?: number
  aspectRatio?: string
}



export async function POST(request: NextRequest) {
  try {
    const body: VideoRequest = await request.json()
    const { prompt, duration = 5, aspectRatio = '16:9' } = body

    // Validate input
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: 'Prompt is required and must be a non-empty string' },
        { status: 400 }
      )
    }

    if (prompt.length > 500) {
      return NextResponse.json(
        { error: 'Prompt must be 500 characters or less' },
        { status: 400 }
      )
    }

    // Enhance prompt for better video generation
    const enhancedPrompt = `Create a high-quality, cinematic video: ${prompt.trim()}. The video should be visually stunning with smooth camera movements, professional lighting, and rich details. Duration: ${duration} seconds, aspect ratio: ${aspectRatio}.`

    console.log('Generating video with prompt:', enhancedPrompt)

    // Make request to custom AI endpoint
    const aiResponse = await fetch('https://oi-server.onrender.com/chat/completions', {
      method: 'POST',
      headers: {
        'customerId': 'cus_Szde3rnRXMofEO',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer xxx'
      },
      body: JSON.stringify({
        model: 'replicate/google/veo-3',
        messages: [
          {
            role: 'user',
            content: enhancedPrompt
          }
        ]
      })
    })

    if (!aiResponse.ok) {
      console.error('AI API Error:', aiResponse.status, aiResponse.statusText)
      const errorText = await aiResponse.text()
      console.error('Error details:', errorText)
      
      return NextResponse.json(
        { error: `Video generation failed: ${aiResponse.status} ${aiResponse.statusText}` },
        { status: 500 }
      )
    }

    // Check response content type
    const contentType = aiResponse.headers.get('content-type')
    console.log('Response content type:', contentType)

    if (contentType?.includes('application/json')) {
      // Handle JSON response (might contain URL or error)
      const data = await aiResponse.json()
      console.log('AI Response data:', data)
      
      if (data.error) {
        return NextResponse.json(
          { error: data.error },
          { status: 500 }
        )
      }

      // Handle OpenAI-style response format
      if (data.choices && data.choices.length > 0 && data.choices[0].message && data.choices[0].message.content) {
        const videoUrl = data.choices[0].message.content.trim()
        console.log('Video URL extracted:', videoUrl)
        return NextResponse.json({ videoUrl })
      }

      // If response contains direct video URL properties
      if (data.url || data.videoUrl || data.output) {
        const videoUrl = data.url || data.videoUrl || data.output
        return NextResponse.json({ videoUrl })
      }

      // If response contains the video content directly
      if (data.content) {
        return NextResponse.json({ videoUrl: data.content })
      }

      console.log('Unexpected response structure:', JSON.stringify(data, null, 2))
      return NextResponse.json(
        { error: 'Unexpected response format from video generation service' },
        { status: 500 }
      )
    } else if (contentType?.includes('video/') || contentType?.includes('application/octet-stream')) {
      // Handle binary video response
      const videoBuffer = await aiResponse.arrayBuffer()
      
      // Return the video directly as a blob
      return new NextResponse(videoBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'video/mp4',
          'Content-Disposition': 'attachment; filename="generated-video.mp4"',
          'Cache-Control': 'no-cache'
        }
      })
    } else {
      // Try to get text response for debugging
      const responseText = await aiResponse.text()
      console.log('Unexpected response:', responseText)
      
      return NextResponse.json(
        { error: 'Unexpected response format from video generation service' },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Video generation error:', error)
    
    if (error instanceof Error) {
      // Handle specific error types
      if (error.message.includes('fetch')) {
        return NextResponse.json(
          { error: 'Unable to connect to video generation service. Please try again.' },
          { status: 503 }
        )
      }
      
      return NextResponse.json(
        { error: `Video generation failed: ${error.message}` },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: 'An unexpected error occurred during video generation' },
      { status: 500 }
    )
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}