'use client'

import { useState } from 'react'
import { User, Phone, Mail, Calendar, Tag, Plus, Search, Edit, Trash2, Fingerprint } from 'lucide-react'

interface Contact {
  id: string
  name: string
  phone: string
  email: string
  company?: string
  lastContact?: string
  totalCalls: number
  tags: string[]
  biometricEnrolled: boolean
  sentiment?: 'positive' | 'neutral' | 'negative'
  notes?: string
}

export default function CRMDashboard() {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'John Smith',
      phone: '+1 (555) 123-4567',
      email: 'john@example.com',
      company: 'Acme Corp',
      lastContact: '2025-12-09',
      totalCalls: 15,
      tags: ['VIP', 'Enterprise'],
      biometricEnrolled: true,
      sentiment: 'positive',
      notes: 'Interested in premium package'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      phone: '+1 (555) 234-5678',
      email: 'sarah@example.com',
      company: 'Tech Solutions',
      lastContact: '2025-12-08',
      totalCalls: 8,
      tags: ['Lead'],
      biometricEnrolled: false,
      sentiment: 'neutral',
      notes: 'Follow up next week'
    },
    {
      id: '3',
      name: 'Mike Wilson',
      phone: '+1 (555) 345-6789',
      email: 'mike@example.com',
      company: 'Global Industries',
      lastContact: '2025-12-07',
      totalCalls: 23,
      tags: ['VIP', 'Active'],
      biometricEnrolled: true,
      sentiment: 'positive',
      notes: 'Long-term customer, very satisfied'
    },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newContact, setNewContact] = useState<Partial<Contact>>({
    name: '',
    phone: '',
    email: '',
    company: '',
    tags: [],
    biometricEnrolled: false,
  })

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.company?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const addContact = () => {
    if (!newContact.name || !newContact.phone) return

    const contact: Contact = {
      id: Date.now().toString(),
      name: newContact.name,
      phone: newContact.phone,
      email: newContact.email || '',
      company: newContact.company,
      totalCalls: 0,
      tags: newContact.tags || [],
      biometricEnrolled: newContact.biometricEnrolled || false,
    }

    setContacts([...contacts, contact])
    setNewContact({ name: '', phone: '', email: '', company: '', tags: [], biometricEnrolled: false })
    setShowAddForm(false)
  }

  const deleteContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id))
    if (selectedContact?.id === id) setSelectedContact(null)
  }

  const getSentimentColor = (sentiment?: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-400'
      case 'negative': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">CRM Dashboard</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Contact
        </button>
      </div>

      {showAddForm && (
        <div className="bg-slate-700 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">New Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={newContact.name}
              onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
              placeholder="Name *"
              className="px-4 py-2 bg-slate-600 text-white rounded-lg border border-slate-500 focus:outline-none focus:border-purple-500"
            />
            <input
              type="tel"
              value={newContact.phone}
              onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
              placeholder="Phone *"
              className="px-4 py-2 bg-slate-600 text-white rounded-lg border border-slate-500 focus:outline-none focus:border-purple-500"
            />
            <input
              type="email"
              value={newContact.email}
              onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
              placeholder="Email"
              className="px-4 py-2 bg-slate-600 text-white rounded-lg border border-slate-500 focus:outline-none focus:border-purple-500"
            />
            <input
              type="text"
              value={newContact.company}
              onChange={(e) => setNewContact({ ...newContact, company: e.target.value })}
              placeholder="Company"
              className="px-4 py-2 bg-slate-600 text-white rounded-lg border border-slate-500 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <label className="flex items-center gap-2 text-white">
              <input
                type="checkbox"
                checked={newContact.biometricEnrolled}
                onChange={(e) => setNewContact({ ...newContact, biometricEnrolled: e.target.checked })}
                className="w-4 h-4"
              />
              <Fingerprint className="w-4 h-4" />
              Biometric Enrolled
            </label>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={addContact}
              disabled={!newContact.name || !newContact.phone}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg font-semibold transition-all"
            >
              Save
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-6 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg font-semibold transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="bg-slate-700 rounded-lg p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search contacts..."
            className="w-full pl-10 pr-4 py-2 bg-slate-600 text-white rounded-lg border border-slate-500 focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-700 rounded-lg p-6 space-y-3 max-h-[600px] overflow-y-auto">
          <h3 className="text-xl font-bold text-white mb-4">Contacts ({filteredContacts.length})</h3>
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              className={`bg-slate-600 rounded-lg p-4 cursor-pointer transition-all hover:bg-slate-500 ${
                selectedContact?.id === contact.id ? 'ring-2 ring-purple-500' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-400" />
                    <h4 className="text-white font-semibold">{contact.name}</h4>
                    {contact.biometricEnrolled && (
                      <span title="Biometric Enrolled">
                        <Fingerprint className="w-4 h-4 text-green-400" />
                      </span>
                    )}
                  </div>
                  <div className="mt-2 space-y-1 text-sm">
                    <p className="text-gray-300 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {contact.phone}
                    </p>
                    {contact.email && (
                      <p className="text-gray-300 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {contact.email}
                      </p>
                    )}
                    {contact.company && (
                      <p className="text-gray-400">{contact.company}</p>
                    )}
                  </div>
                  <div className="mt-2 flex items-center gap-2 flex-wrap">
                    <span className="text-sm text-gray-400">{contact.totalCalls} calls</span>
                    {contact.sentiment && (
                      <span className={`text-sm ${getSentimentColor(contact.sentiment)}`}>
                        • {contact.sentiment}
                      </span>
                    )}
                    {contact.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-purple-600 text-white text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteContact(contact.id)
                  }}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-700 rounded-lg p-6">
          {selectedContact ? (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Contact Details</h3>
                <button className="text-purple-400 hover:text-purple-300">
                  <Edit className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm">Name</label>
                  <p className="text-white font-semibold">{selectedContact.name}</p>
                </div>

                <div>
                  <label className="text-gray-400 text-sm">Phone</label>
                  <p className="text-white">{selectedContact.phone}</p>
                </div>

                {selectedContact.email && (
                  <div>
                    <label className="text-gray-400 text-sm">Email</label>
                    <p className="text-white">{selectedContact.email}</p>
                  </div>
                )}

                {selectedContact.company && (
                  <div>
                    <label className="text-gray-400 text-sm">Company</label>
                    <p className="text-white">{selectedContact.company}</p>
                  </div>
                )}

                <div>
                  <label className="text-gray-400 text-sm">Last Contact</label>
                  <p className="text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {selectedContact.lastContact || 'Never'}
                  </p>
                </div>

                <div>
                  <label className="text-gray-400 text-sm">Total Calls</label>
                  <p className="text-white">{selectedContact.totalCalls}</p>
                </div>

                <div>
                  <label className="text-gray-400 text-sm">Voice Biometric</label>
                  <p className={`flex items-center gap-2 ${selectedContact.biometricEnrolled ? 'text-green-400' : 'text-gray-400'}`}>
                    <Fingerprint className="w-4 h-4" />
                    {selectedContact.biometricEnrolled ? 'Enrolled' : 'Not Enrolled'}
                  </p>
                </div>

                {selectedContact.sentiment && (
                  <div>
                    <label className="text-gray-400 text-sm">Sentiment</label>
                    <p className={getSentimentColor(selectedContact.sentiment)}>
                      {selectedContact.sentiment}
                    </p>
                  </div>
                )}

                {selectedContact.tags.length > 0 && (
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Tags</label>
                    <div className="flex gap-2 flex-wrap">
                      {selectedContact.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-purple-600 text-white text-sm rounded-full flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedContact.notes && (
                  <div>
                    <label className="text-gray-400 text-sm">Notes</label>
                    <p className="text-white">{selectedContact.notes}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-600">
                  <button className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all">
                    <Phone className="w-5 h-5" />
                    Call {selectedContact.name}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 py-12">
              <User className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Select a contact to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
