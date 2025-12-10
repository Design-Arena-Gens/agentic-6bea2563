'use client'

import { useState } from 'react'
import { BarChart3, TrendingUp, Users, Phone, Clock, Smile, Meh, Frown, FileText, Download } from 'lucide-react'

interface CallAnalytics {
  totalCalls: number
  totalDuration: number
  averageDuration: number
  inboundCalls: number
  outboundCalls: number
  sentimentPositive: number
  sentimentNeutral: number
  sentimentNegative: number
  biometricVerified: number
  peakHours: { hour: number; calls: number }[]
}

interface Transcript {
  id: string
  callId: string
  caller: string
  date: string
  duration: string
  sentiment: 'positive' | 'neutral' | 'negative'
  text: string
  keyHighlights: string[]
}

export default function Analytics() {
  const [analytics] = useState<CallAnalytics>({
    totalCalls: 342,
    totalDuration: 82800, // in seconds
    averageDuration: 242,
    inboundCalls: 198,
    outboundCalls: 144,
    sentimentPositive: 215,
    sentimentNeutral: 98,
    sentimentNegative: 29,
    biometricVerified: 287,
    peakHours: [
      { hour: 9, calls: 45 },
      { hour: 10, calls: 52 },
      { hour: 11, calls: 48 },
      { hour: 14, calls: 56 },
      { hour: 15, calls: 51 },
    ],
  })

  const [transcripts] = useState<Transcript[]>([
    {
      id: '1',
      callId: 'CALL-001',
      caller: 'John Smith',
      date: '2025-12-10 09:30',
      duration: '4:23',
      sentiment: 'positive',
      text: 'Hello, I wanted to follow up on our previous conversation about the premium package. After reviewing the features, I\'m very interested in proceeding. Can you help me with the next steps?',
      keyHighlights: ['Interest in premium package', 'Ready to proceed', 'Needs guidance on next steps'],
    },
    {
      id: '2',
      callId: 'CALL-002',
      caller: 'Sarah Johnson',
      date: '2025-12-10 08:15',
      duration: '3:12',
      sentiment: 'neutral',
      text: 'Hi, I\'m calling to inquire about your services. Could you provide more information about pricing and what\'s included in the basic plan?',
      keyHighlights: ['New inquiry', 'Interested in basic plan', 'Needs pricing information'],
    },
    {
      id: '3',
      callId: 'CALL-003',
      caller: 'Mike Wilson',
      date: '2025-12-09 16:45',
      duration: '6:54',
      sentiment: 'positive',
      text: 'Thank you for the excellent support! The implementation went smoothly, and our team is very happy with the results. We\'d like to discuss expanding our subscription.',
      keyHighlights: ['Satisfied customer', 'Successful implementation', 'Expansion opportunity'],
    },
  ])

  const [selectedTranscript, setSelectedTranscript] = useState<Transcript | null>(null)

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${mins}m`
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <Smile className="w-5 h-5 text-green-400" />
      case 'negative': return <Frown className="w-5 h-5 text-red-400" />
      default: return <Meh className="w-5 h-5 text-gray-400" />
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-400'
      case 'negative': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const exportAnalytics = () => {
    const data = JSON.stringify(analytics, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'analytics-export.json'
    a.click()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Analytics Dashboard</h2>
        <button
          onClick={exportAnalytics}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-all"
        >
          <Download className="w-5 h-5" />
          Export
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Phone className="w-8 h-8 text-white opacity-80" />
            <TrendingUp className="w-6 h-6 text-white opacity-60" />
          </div>
          <p className="text-white text-3xl font-bold">{analytics.totalCalls}</p>
          <p className="text-blue-100 text-sm">Total Calls</p>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-white opacity-80" />
            <BarChart3 className="w-6 h-6 text-white opacity-60" />
          </div>
          <p className="text-white text-3xl font-bold">{formatDuration(analytics.totalDuration)}</p>
          <p className="text-green-100 text-sm">Total Duration</p>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-white opacity-80" />
            <TrendingUp className="w-6 h-6 text-white opacity-60" />
          </div>
          <p className="text-white text-3xl font-bold">{analytics.biometricVerified}</p>
          <p className="text-purple-100 text-sm">Biometric Verified</p>
        </div>

        <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Smile className="w-8 h-8 text-white opacity-80" />
            <TrendingUp className="w-6 h-6 text-white opacity-60" />
          </div>
          <p className="text-white text-3xl font-bold">
            {Math.round((analytics.sentimentPositive / analytics.totalCalls) * 100)}%
          </p>
          <p className="text-orange-100 text-sm">Positive Sentiment</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-700 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-6 h-6" />
            Call Distribution
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">Inbound Calls</span>
                <span className="text-white font-semibold">{analytics.inboundCalls}</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all"
                  style={{ width: `${(analytics.inboundCalls / analytics.totalCalls) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">Outbound Calls</span>
                <span className="text-white font-semibold">{analytics.outboundCalls}</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all"
                  style={{ width: `${(analytics.outboundCalls / analytics.totalCalls) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-700 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Smile className="w-6 h-6" />
            Sentiment Analysis
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-green-400 flex items-center gap-2">
                  <Smile className="w-4 h-4" />
                  Positive
                </span>
                <span className="text-white font-semibold">{analytics.sentimentPositive}</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all"
                  style={{ width: `${(analytics.sentimentPositive / analytics.totalCalls) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400 flex items-center gap-2">
                  <Meh className="w-4 h-4" />
                  Neutral
                </span>
                <span className="text-white font-semibold">{analytics.sentimentNeutral}</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-3">
                <div
                  className="bg-gray-500 h-3 rounded-full transition-all"
                  style={{ width: `${(analytics.sentimentNeutral / analytics.totalCalls) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-red-400 flex items-center gap-2">
                  <Frown className="w-4 h-4" />
                  Negative
                </span>
                <span className="text-white font-semibold">{analytics.sentimentNegative}</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-3">
                <div
                  className="bg-red-500 h-3 rounded-full transition-all"
                  style={{ width: `${(analytics.sentimentNegative / analytics.totalCalls) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Peak Hours */}
      <div className="bg-slate-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Peak Call Hours</h3>
        <div className="flex items-end justify-between gap-2 h-48">
          {analytics.peakHours.map((hour) => (
            <div key={hour.hour} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg transition-all hover:from-purple-500 hover:to-purple-300"
                   style={{ height: `${(hour.calls / 60) * 100}%` }}>
              </div>
              <span className="text-white text-sm font-semibold">{hour.calls}</span>
              <span className="text-gray-400 text-xs">{hour.hour}:00</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transcripts & Highlights */}
      <div className="bg-slate-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Recent Transcripts & Key Highlights
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {transcripts.map((transcript) => (
              <div
                key={transcript.id}
                onClick={() => setSelectedTranscript(transcript)}
                className={`bg-slate-600 rounded-lg p-4 cursor-pointer transition-all hover:bg-slate-500 ${
                  selectedTranscript?.id === transcript.id ? 'ring-2 ring-purple-500' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-white font-semibold">{transcript.caller}</p>
                    <p className="text-gray-400 text-sm">{transcript.date}</p>
                  </div>
                  {getSentimentIcon(transcript.sentiment)}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {transcript.duration}
                  </span>
                  <span>{transcript.callId}</span>
                </div>
                <p className="text-gray-300 text-sm mt-2 line-clamp-2">{transcript.text}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-600 rounded-lg p-4">
            {selectedTranscript ? (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-white font-semibold">{selectedTranscript.caller}</h4>
                  <span className={`text-sm ${getSentimentColor(selectedTranscript.sentiment)}`}>
                    {selectedTranscript.sentiment}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Transcript</label>
                    <p className="text-white text-sm mt-1 leading-relaxed">{selectedTranscript.text}</p>
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm">Key Highlights</label>
                    <ul className="mt-2 space-y-2">
                      {selectedTranscript.keyHighlights.map((highlight, i) => (
                        <li key={i} className="text-purple-300 text-sm flex items-start gap-2">
                          <span className="text-purple-400">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-slate-500">
                    <button className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold text-sm transition-all">
                      Download
                    </button>
                    <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2">
                      <FileText className="w-4 h-4" />
                      Full Report
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-12">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Select a transcript to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
