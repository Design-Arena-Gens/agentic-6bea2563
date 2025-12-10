'use client'

import { useState, useEffect } from 'react'
import { Phone, PhoneOff, PhoneOutgoing, PhoneIncoming, Mic, MicOff, Volume2, VolumeX, Fingerprint, MessageSquare } from 'lucide-react'

interface Call {
  id: string
  type: 'inbound' | 'outbound'
  number: string
  status: 'active' | 'ringing' | 'ended'
  duration: number
  biometricVerified?: boolean
  sentiment?: 'positive' | 'neutral' | 'negative'
  transcript?: string
}

export default function CallInterface() {
  const [activeCall, setActiveCall] = useState<Call | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeakerOn, setIsSpeakerOn] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [recentCalls, setRecentCalls] = useState<Call[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [sentiment, setSentiment] = useState<'positive' | 'neutral' | 'negative'>('neutral')

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (activeCall && activeCall.status === 'active') {
      interval = setInterval(() => {
        setActiveCall(prev => prev ? { ...prev, duration: prev.duration + 1 } : null)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [activeCall])

  const startOutboundCall = async () => {
    if (!phoneNumber) return

    const newCall: Call = {
      id: Date.now().toString(),
      type: 'outbound',
      number: phoneNumber,
      status: 'ringing',
      duration: 0,
    }

    setActiveCall(newCall)
    setIsRecording(true)

    // Simulate call connecting after 2 seconds
    setTimeout(() => {
      setActiveCall(prev => prev ? { ...prev, status: 'active', biometricVerified: true } : null)
      simulateTranscription()
    }, 2000)
  }

  const simulateInboundCall = () => {
    const newCall: Call = {
      id: Date.now().toString(),
      type: 'inbound',
      number: '+1 (555) 123-4567',
      status: 'ringing',
      duration: 0,
    }
    setActiveCall(newCall)
  }

  const answerCall = () => {
    setActiveCall(prev => prev ? { ...prev, status: 'active', biometricVerified: true } : null)
    setIsRecording(true)
    simulateTranscription()
  }

  const endCall = async () => {
    if (!activeCall) return

    const endedCall = { ...activeCall, status: 'ended' as const, transcript }
    setRecentCalls(prev => [endedCall, ...prev.slice(0, 9)])

    // Send WhatsApp message after call ends
    await sendWhatsAppSummary(endedCall)

    setActiveCall(null)
    setIsRecording(false)
    setTranscript('')
    setSentiment('neutral')
    setPhoneNumber('')
  }

  const simulateTranscription = () => {
    const phrases = [
      "Hello, how can I help you today?",
      "I'm interested in learning more about your services.",
      "That sounds great! Can you tell me more?",
      "Yes, I'd like to schedule a meeting.",
      "Thank you for your time.",
    ]

    let index = 0
    const interval = setInterval(() => {
      if (index < phrases.length && activeCall?.status === 'active') {
        setTranscript(prev => prev + (prev ? '\n' : '') + phrases[index])

        // Update sentiment based on keywords
        if (phrases[index].includes('great') || phrases[index].includes('thank')) {
          setSentiment('positive')
        } else if (phrases[index].includes('problem') || phrases[index].includes('issue')) {
          setSentiment('negative')
        }

        index++
      } else {
        clearInterval(interval)
      }
    }, 3000)
  }

  const sendWhatsAppSummary = async (call: Call) => {
    try {
      await fetch('/api/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: call.number,
          message: generateCallSummary(call)
        })
      })
    } catch (error) {
      console.error('Failed to send WhatsApp message:', error)
    }
  }

  const generateCallSummary = (call: Call): string => {
    return `📞 Call Summary\n\n` +
           `Duration: ${formatDuration(call.duration)}\n` +
           `Sentiment: ${call.sentiment || sentiment}\n` +
           `Biometric: ${call.biometricVerified ? '✅ Verified' : '❌ Not verified'}\n\n` +
           `Key Highlights:\n${extractKeyPoints(call.transcript || transcript)}\n\n` +
           `Full Transcript Available in Portal`
  }

  const extractKeyPoints = (text: string): string => {
    const lines = text.split('\n').filter(l => l.trim())
    return lines.slice(0, 3).map((l, i) => `${i + 1}. ${l}`).join('\n')
  }

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getSentimentColor = (sent: string) => {
    switch (sent) {
      case 'positive': return 'text-green-400'
      case 'negative': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {!activeCall ? (
        <>
          <div className="bg-slate-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-4">Make a Call</h2>
            <div className="flex gap-3">
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter phone number"
                className="flex-1 px-4 py-3 bg-slate-600 text-white rounded-lg border border-slate-500 focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={startOutboundCall}
                disabled={!phoneNumber}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg font-semibold flex items-center gap-2 transition-all"
              >
                <PhoneOutgoing className="w-5 h-5" />
                Call
              </button>
            </div>
            <button
              onClick={simulateInboundCall}
              className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-all"
            >
              <PhoneIncoming className="w-5 h-5" />
              Simulate Inbound Call
            </button>
          </div>

          {recentCalls.length > 0 && (
            <div className="bg-slate-700 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Recent Calls</h2>
              <div className="space-y-3">
                {recentCalls.map((call) => (
                  <div key={call.id} className="bg-slate-600 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {call.type === 'inbound' ? (
                        <PhoneIncoming className="w-5 h-5 text-blue-400" />
                      ) : (
                        <PhoneOutgoing className="w-5 h-5 text-green-400" />
                      )}
                      <div>
                        <p className="text-white font-semibold">{call.number}</p>
                        <p className="text-gray-400 text-sm">{formatDuration(call.duration)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {call.biometricVerified && (
                        <span title="Biometric Verified">
                          <Fingerprint className="w-5 h-5 text-green-400" />
                        </span>
                      )}
                      {call.sentiment && (
                        <span className={`text-sm ${getSentimentColor(call.sentiment)}`}>
                          {call.sentiment}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="bg-slate-700 rounded-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-block p-6 bg-purple-600 rounded-full mb-4">
              {activeCall.status === 'ringing' ? (
                <Phone className="w-16 h-16 text-white animate-pulse" />
              ) : (
                <Phone className="w-16 h-16 text-white" />
              )}
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">{activeCall.number}</h2>
            <p className="text-gray-300 text-lg">
              {activeCall.status === 'ringing' ? 'Calling...' : formatDuration(activeCall.duration)}
            </p>
            {activeCall.type === 'inbound' && activeCall.status === 'ringing' && (
              <p className="text-purple-400 mt-2">Incoming Call</p>
            )}
            {activeCall.biometricVerified && (
              <div className="flex items-center justify-center gap-2 mt-3 text-green-400">
                <Fingerprint className="w-5 h-5" />
                <span>Voice Biometric Verified</span>
              </div>
            )}
          </div>

          {activeCall.status === 'active' && (
            <div className="bg-slate-600 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Mic className="w-4 h-4" />
                  Live Transcription
                </h3>
                <span className={`text-sm font-semibold ${getSentimentColor(sentiment)}`}>
                  Sentiment: {sentiment}
                </span>
              </div>
              <div className="text-gray-300 text-sm max-h-32 overflow-y-auto whitespace-pre-wrap">
                {transcript || 'Listening...'}
              </div>
              {isRecording && (
                <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                  <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                  Recording
                </div>
              )}
            </div>
          )}

          <div className="flex justify-center gap-4">
            {activeCall.status === 'ringing' && activeCall.type === 'inbound' && (
              <button
                onClick={answerCall}
                className="p-6 bg-green-600 hover:bg-green-700 rounded-full transition-all"
              >
                <Phone className="w-8 h-8 text-white" />
              </button>
            )}

            {activeCall.status === 'active' && (
              <>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-4 rounded-full transition-all ${
                    isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                >
                  {isMuted ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
                </button>
                <button
                  onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                  className={`p-4 rounded-full transition-all ${
                    isSpeakerOn ? 'bg-purple-600 hover:bg-purple-700' : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                >
                  {isSpeakerOn ? <Volume2 className="w-6 h-6 text-white" /> : <VolumeX className="w-6 h-6 text-white" />}
                </button>
              </>
            )}

            <button
              onClick={endCall}
              className="p-6 bg-red-600 hover:bg-red-700 rounded-full transition-all"
            >
              <PhoneOff className="w-8 h-8 text-white" />
            </button>
          </div>

          {activeCall.status === 'active' && (
            <div className="mt-6 text-center text-gray-400 text-sm flex items-center justify-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp summary will be sent when call ends</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
