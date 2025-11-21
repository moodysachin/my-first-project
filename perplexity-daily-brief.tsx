import React, { useState } from 'react';
import { Mail, Zap, Clock, TrendingUp, Sparkles, Check, Settings, Bell } from 'lucide-react';

export default function PerplexityDailyBrief() {
  const [view, setView] = useState('settings');
  const [enabled, setEnabled] = useState(false);
  const [preferences, setPreferences] = useState({
    storyCount: 5,
    deliveryTime: '07:00',
    topics: ['Technology', 'Business', 'Science'],
    format: 'digest'
  });

  const topicOptions = [
    'Technology', 'Business', 'Science', 'Health', 'Politics',
    'Environment', 'Sports', 'Entertainment', 'Finance', 'Space'
  ];

  const sampleBrief = {
    date: 'Tuesday, November 18, 2025',
    stories: [
      {
        id: 1,
        title: 'OpenAI Releases GPT-5 with Breakthrough Reasoning Capabilities',
        source: 'The Verge',
        category: 'Technology',
        readTime: '3 min',
        summary: 'OpenAI announced GPT-5 today, featuring significant improvements in logical reasoning and multimodal understanding. Early tests show 40% better performance on complex problem-solving tasks.',
        why: 'Selected because you follow AI developments and this represents a major industry shift',
        relevanceScore: 98
      },
      {
        id: 2,
        title: 'Federal Reserve Signals Potential Rate Cut in December',
        source: 'Financial Times',
        category: 'Business',
        readTime: '4 min',
        summary: 'Fed Chair Jerome Powell hinted at a possible 0.25% rate reduction following declining inflation metrics. Markets responded positively with S&P 500 gaining 1.2%.',
        why: 'Impacts global markets and aligns with your interest in economic policy',
        relevanceScore: 95
      },
      {
        id: 3,
        title: 'Breakthrough in Quantum Computing: IBM Achieves Error Correction Milestone',
        source: 'Nature',
        category: 'Science',
        readTime: '5 min',
        summary: 'IBM researchers successfully demonstrated quantum error correction at scale, bringing practical quantum computing significantly closer to reality.',
        why: 'Major scientific advancement in your followed technology sector',
        relevanceScore: 92
      },
      {
        id: 4,
        title: 'Global Climate Summit Reaches Historic Agreement on Carbon Pricing',
        source: 'Reuters',
        category: 'Environment',
        readTime: '4 min',
        summary: '150+ nations agreed to unified carbon pricing framework, marking the most significant climate policy coordination since Paris Agreement.',
        why: 'High-impact global news relevant to business and policy interests',
        relevanceScore: 89
      },
      {
        id: 5,
        title: 'SpaceX Starship Successfully Completes First Mars Trajectory Test',
        source: 'Space.com',
        category: 'Space',
        readTime: '3 min',
        summary: 'Starship completed a full Mars-mission profile simulation, validating life support and propulsion systems for 2027 crewed mission.',
        why: 'Trending story with 50K+ searches, matches your science interests',
        relevanceScore: 87
      }
    ]
  };

  const toggleTopic = (topic) => {
    setPreferences(prev => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter(t => t !== topic)
        : [...prev.topics, topic]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Perplexity</h1>
              <p className="text-xs text-blue-400">Daily Brief</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setView('settings')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                view === 'settings' ? 'bg-blue-500 text-white' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={() => setView('preview')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                view === 'preview' ? 'bg-blue-500 text-white' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Mail className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Settings View */}
      {view === 'settings' && (
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-400">NEW FEATURE</span>
            </div>
            <h2 className="text-5xl font-bold mb-4">Your Intelligence, Simplified</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Cut through information overload. Get 3-5 perfectly curated stories delivered to your inbox every morning.
            </p>
          </div>

          {/* Main Toggle */}
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-400/30 rounded-2xl p-8 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Mail className="w-6 h-6 text-blue-400" />
                  <h3 className="text-2xl font-bold">Daily Brief</h3>
                </div>
                <p className="text-gray-300">
                  Receive a personalized digest of the most important news every morning
                </p>
              </div>
              <button
                onClick={() => setEnabled(!enabled)}
                className={`relative w-20 h-10 rounded-full transition-colors ${
                  enabled ? 'bg-blue-500' : 'bg-gray-600'
                }`}
              >
                <div
                  className={`absolute top-1 w-8 h-8 bg-white rounded-full shadow-lg transition-transform ${
                    enabled ? 'translate-x-11' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {enabled && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <Check className="w-5 h-5" />
                  <span>Daily Brief is active. Your first email arrives tomorrow at {preferences.deliveryTime}.</span>
                </div>
              </div>
            )}
          </div>

          {/* Configuration */}
          {enabled && (
            <div className="space-y-6">
              {/* Number of Stories */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <label className="block font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  Number of Stories
                </label>
                <div className="flex gap-3">
                  {[3, 5, 7].map(count => (
                    <button
                      key={count}
                      onClick={() => setPreferences(prev => ({ ...prev, storyCount: count }))}
                      className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                        preferences.storyCount === count
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      {count} stories
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-400 mt-3">
                  {preferences.storyCount === 3 && '~5 min read - Essential headlines only'}
                  {preferences.storyCount === 5 && '~10 min read - Balanced coverage (Recommended)'}
                  {preferences.storyCount === 7 && '~15 min read - Comprehensive briefing'}
                </p>
              </div>

              {/* Delivery Time */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <label className="block font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  Delivery Time
                </label>
                <input
                  type="time"
                  value={preferences.deliveryTime}
                  onChange={(e) => setPreferences(prev => ({ ...prev, deliveryTime: e.target.value }))}
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400"
                />
                <p className="text-sm text-gray-400 mt-3">
                  Your brief will arrive in your inbox at this time (your local timezone)
                </p>
              </div>

              {/* Topics */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <label className="block font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" />
                  Topics of Interest
                </label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {topicOptions.map(topic => (
                    <button
                      key={topic}
                      onClick={() => toggleTopic(topic)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        preferences.topics.includes(topic)
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      {preferences.topics.includes(topic) && <Check className="w-4 h-4 inline mr-1" />}
                      {topic}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-400">
                  AI will prioritize these topics but may include high-impact stories from other areas
                </p>
              </div>

              {/* Format */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <label className="block font-semibold mb-4">Email Format</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPreferences(prev => ({ ...prev, format: 'digest' }))}
                    className={`p-4 rounded-lg text-left transition-colors ${
                      preferences.format === 'digest'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    <div className="font-medium mb-1">Digest View</div>
                    <div className="text-sm opacity-80">Summaries with links to full articles</div>
                  </button>
                  <button
                    onClick={() => setPreferences(prev => ({ ...prev, format: 'minimal' }))}
                    className={`p-4 rounded-lg text-left transition-colors ${
                      preferences.format === 'minimal'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    <div className="font-medium mb-1">Minimal View</div>
                    <div className="text-sm opacity-80">Headlines only, ultra-scannable</div>
                  </button>
                </div>
              </div>

              {/* Preview Button */}
              <button
                onClick={() => setView('preview')}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Preview Tomorrow's Brief
              </button>
            </div>
          )}

          {/* Value Props */}
          {!enabled && (
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="font-bold mb-2">Save 30 Minutes Daily</h4>
                <p className="text-sm text-gray-400">Skip the endless scrolling. Get only what matters.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="font-bold mb-2">AI-Powered Curation</h4>
                <p className="text-sm text-gray-400">Personalized to your interests and reading habits.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="font-bold mb-2">Stay Ahead</h4>
                <p className="text-sm text-gray-400">Never miss critical developments in your field.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Email Preview */}
      {view === 'preview' && (
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="mb-8">
            <button
              onClick={() => setView('settings')}
              className="text-blue-400 hover:text-blue-300 flex items-center gap-2 mb-4"
            >
              ← Back to Settings
            </button>
            <h2 className="text-3xl font-bold mb-2">Email Preview</h2>
            <p className="text-gray-400">This is how your Daily Brief will look</p>
          </div>

          {/* Email Container */}
          <div className="bg-white text-gray-900 rounded-xl shadow-2xl overflow-hidden">
            {/* Email Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Your Daily Brief</h3>
                  <p className="text-blue-100">{sampleBrief.date}</p>
                </div>
              </div>
              <p className="text-blue-50">
                Good morning! Here are your {preferences.storyCount} most important stories today.
              </p>
            </div>

            {/* Stories */}
            <div className="p-8 space-y-6">
              {sampleBrief.stories.slice(0, preferences.storyCount).map((story, idx) => (
                <div key={story.id} className="border-b border-gray-200 pb-6 last:border-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-blue-600">#{idx + 1}</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                        {story.category}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">{story.readTime}</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{story.title}</h4>
                  <p className="text-gray-700 mb-3 leading-relaxed">{story.summary}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{story.source}</span>
                    <a
                      href="#"
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                    >
                      Read full article →
                    </a>
                  </div>
                  <div className="mt-3 bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                    <p className="text-xs text-gray-600">
                      <span className="font-semibold">Why this matters:</span> {story.why}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Email Footer */}
            <div className="bg-gray-50 p-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center mb-3">
                That's your brief for today. Stay curious! 🚀
              </p>
              <div className="flex justify-center gap-4 text-sm">
                <a href="#" className="text-blue-600 hover:underline">Manage preferences</a>
                <span className="text-gray-400">•</span>
                <a href="#" className="text-blue-600 hover:underline">View on Perplexity</a>
                <span className="text-gray-400">•</span>
                <a href="#" className="text-gray-400 hover:text-gray-600">Unsubscribe</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}