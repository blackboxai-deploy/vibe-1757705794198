import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function Homepage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI Video Generator
              </h1>
            </div>
            <Link href="/generate">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Start Creating
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6 bg-purple-900/30 text-purple-300 border-purple-600">
            Powered by Advanced AI Technology
          </Badge>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Transform Text into
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Realistic Videos
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Create professional-quality videos from simple text descriptions using cutting-edge AI technology. 
            No video editing skills required – just describe what you want to see.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/generate">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg font-semibold">
                Generate Video Now
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-6 text-lg">
              View Examples
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader>
              <CardTitle className="text-purple-400">High-Quality Output</CardTitle>
              <CardDescription className="text-slate-400">
                Generate stunning, realistic videos with professional-grade quality and smooth motion.
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader>
              <CardTitle className="text-pink-400">Simple Text Input</CardTitle>
              <CardDescription className="text-slate-400">
                Just describe your vision in plain text and watch it come to life in stunning video format.
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader>
              <CardTitle className="text-blue-400">Fast Generation</CardTitle>
              <CardDescription className="text-slate-400">
                Advanced AI processing delivers your videos quickly without compromising on quality.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Use Cases Section */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-white mb-8">Perfect For</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-lg bg-slate-800/30 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Content Creation</h4>
              <p className="text-slate-400 text-sm">Social media posts, marketing content, and promotional videos</p>
            </div>
            <div className="p-6 rounded-lg bg-slate-800/30 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Education</h4>
              <p className="text-slate-400 text-sm">Explainer videos, tutorials, and educational content</p>
            </div>
            <div className="p-6 rounded-lg bg-slate-800/30 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Entertainment</h4>
              <p className="text-slate-400 text-sm">Creative storytelling, concept visualization, and artistic projects</p>
            </div>
            <div className="p-6 rounded-lg bg-slate-800/30 border border-slate-700">
              <h4 className="font-semibold text-white mb-2">Business</h4>
              <p className="text-slate-400 text-sm">Product demos, presentations, and corporate communications</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-2xl p-12 border border-purple-800/30">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Create?</h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Start generating amazing videos from text descriptions. No account required, no credit card needed.
          </p>
          <Link href="/generate">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-6 text-lg font-semibold">
              Start Generating Videos
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-400">
            <p>&copy; 2024 AI Video Generator. Creating the future of content generation.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}