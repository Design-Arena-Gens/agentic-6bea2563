'use client'

import { useState } from 'react'
import { Phone, PhoneCall, Users, BarChart3, MessageSquare, Mic, Fingerprint, FileText } from 'lucide-react'
import CallInterface from '@/components/CallInterface'
import CRMDashboard from '@/components/CRMDashboard'
import Analytics from '@/components/Analytics'

export default function Home() {
  const [activeTab, setActiveTab] = useState('calls')

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Phone className="w-10 h-10 text-purple-400" />
            Voice AI Platform
          </h1>
          <p className="text-gray-300">AI-Powered Voice Communication with Advanced Analytics</p>
        </header>

        <nav className="mb-8">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('calls')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'calls'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              <PhoneCall className="w-5 h-5" />
              Calls
            </button>
            <button
              onClick={() => setActiveTab('crm')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'crm'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              <Users className="w-5 h-5" />
              CRM
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'analytics'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Analytics
            </button>
          </div>
        </nav>

        <div className="bg-slate-800 rounded-xl shadow-2xl p-6 min-h-[600px]">
          {activeTab === 'calls' && <CallInterface />}
          {activeTab === 'crm' && <CRMDashboard />}
          {activeTab === 'analytics' && <Analytics />}
        </div>

        <footer className="mt-8 text-center text-gray-400 text-sm">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <Fingerprint className="w-4 h-4" />
              <span>Voice Biometrics</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>Transcription</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span>Sentiment Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Integration</span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
