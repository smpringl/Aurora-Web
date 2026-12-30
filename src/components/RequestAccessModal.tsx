import { useState, useRef, useEffect } from 'react'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, CheckCircle2, X, ChevronDown } from 'lucide-react'

const TURNSTILE_SITE_KEY = '0x4AAAAAAC2IjTG7p5ZWj4mj'
const SUPABASE_URL = 'https://kfuuqxmaihlwhzfibhvj.supabase.co'

interface CountryEntry {
  code: string
  label: string
  flag: string
  digits: number
  placeholder: string
}

const COUNTRY_CODES: CountryEntry[] = [
  { code: '+1', label: 'United States', flag: '🇺🇸', digits: 10, placeholder: '(555) 000-0000' },
  { code: '+1', label: 'Canada', flag: '🇨🇦', digits: 10, placeholder: '(555) 000-0000' },
  { code: '+44', label: 'United Kingdom', flag: '🇬🇧', digits: 10, placeholder: '7911 123456' },
  { code: '+49', label: 'Germany', flag: '🇩🇪', digits: 11, placeholder: '151 23456789' },
  { code: '+33', label: 'France', flag: '🇫🇷', digits: 9, placeholder: '6 12 34 56 78' },
  { code: '+31', label: 'Netherlands', flag: '🇳🇱', digits: 9, placeholder: '6 12345678' },
  { code: '+46', label: 'Sweden', flag: '🇸🇪', digits: 9, placeholder: '70 123 45 67' },
  { code: '+47', label: 'Norway', flag: '🇳🇴', digits: 8, placeholder: '412 34 567' },
  { code: '+45', label: 'Denmark', flag: '🇩🇰', digits: 8, placeholder: '20 12 34 56' },
  { code: '+358', label: 'Finland', flag: '🇫🇮', digits: 9, placeholder: '41 2345678' },
  { code: '+41', label: 'Switzerland', flag: '🇨🇭', digits: 9, placeholder: '78 123 45 67' },
  { code: '+43', label: 'Austria', flag: '🇦🇹', digits: 10, placeholder: '664 1234567' },
  { code: '+32', label: 'Belgium', flag: '🇧🇪', digits: 9, placeholder: '470 12 34 56' },
  { code: '+39', label: 'Italy', flag: '🇮🇹', digits: 10, placeholder: '312 345 6789' },
  { code: '+34', label: 'Spain', flag: '🇪🇸', digits: 9, placeholder: '612 34 56 78' },
  { code: '+351', label: 'Portugal', flag: '🇵🇹', digits: 9, placeholder: '912 345 678' },
  { code: '+353', label: 'Ireland', flag: '🇮🇪', digits: 9, placeholder: '85 123 4567' },
  { code: '+48', label: 'Poland', flag: '🇵🇱', digits: 9, placeholder: '512 345 678' },
  { code: '+61', label: 'Australia', flag: '🇦🇺', digits: 9, placeholder: '412 345 678' },
  { code: '+64', label: 'New Zealand', flag: '🇳🇿', digits: 9, placeholder: '21 123 4567' },
  { code: '+81', label: 'Japan', flag: '🇯🇵', digits: 10, placeholder: '90 1234 5678' },
  { code: '+82', label: 'South Korea', flag: '🇰🇷', digits: 10, placeholder: '10 1234 5678' },
  { code: '+65', label: 'Singapore', flag: '🇸🇬', digits: 8, placeholder: '9123 4567' },
  { code: '+852', label: 'Hong Kong', flag: '🇭🇰', digits: 8, placeholder: '9123 4567' },
  { code: '+91', label: 'India', flag: '🇮🇳', digits: 10, placeholder: '91234 56789' },
  { code: '+86', label: 'China', flag: '🇨🇳', digits: 11, placeholder: '131 2345 6789' },
  { code: '+55', label: 'Brazil', flag: '🇧🇷', digits: 11, placeholder: '11 91234 5678' },
  { code: '+52', label: 'Mexico', flag: '🇲🇽', digits: 10, placeholder: '55 1234 5678' },
  { code: '+972', label: 'Israel', flag: '🇮🇱', digits: 9, placeholder: '50 123 4567' },
  { code: '+971', label: 'UAE', flag: '🇦🇪', digits: 9, placeholder: '50 123 4567' },
  { code: '+966', label: 'Saudi Arabia', flag: '🇸🇦', digits: 9, placeholder: '51 234 5678' },
  { code: '+27', label: 'South Africa', flag: '🇿🇦', digits: 9, placeholder: '71 123 4567' },
]

const PERSONAL_DOMAINS = new Set([
  'gmail.com','googlemail.com','yahoo.com','yahoo.co.uk','yahoo.co.in',
  'hotmail.com','hotmail.co.uk','outlook.com','outlook.co.uk',
  'live.com','live.co.uk','msn.com',
  'icloud.com','me.com','mac.com',
  'aol.com','aol.co.uk',
  'protonmail.com','proton.me','pm.me',
  'mail.com','zoho.com','zohomail.com','gmx.com','gmx.net',
  'yandex.com','yandex.ru',
])

interface RequestAccessModalProps {
  open: boolean
  onClose: () => void
  defaultTier?: 'starter' | 'growth' | 'enterprise'
}

export default function RequestAccessModal({ open, onClose, defaultTier = 'starter' }: RequestAccessModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [selectedCountryIdx, setSelectedCountryIdx] = useState(0)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false)
  const countryDropdownRef = useRef<HTMLDivElement>(null)
  const [tier, setTier] = useState<'starter' | 'growth' | 'enterprise'>(defaultTier)
  const [useCase, setUseCase] = useState('')
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const turnstileRef = useRef<TurnstileInstance>(null)

  const selectedCountry = COUNTRY_CODES[selectedCountryIdx]

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const resetForm = () => {
    setName('')
    setEmail('')
    setSelectedCountryIdx(0)
    setPhoneNumber('')
    setTier(defaultTier)
    setUseCase('')
    setCaptchaToken(null)
    setError(null)
    setSubmitted(false)
    turnstileRef.current?.reset()
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!name.trim() || !email.trim() || !useCase.trim()) {
      setError('Please fill in all required fields')
      return
    }

    const phoneDigits = phoneNumber.replace(/\D/g, '')
    const expectedDigits = selectedCountry.digits
    if (phoneDigits.length !== expectedDigits) {
      setError(`Phone number for ${selectedCountry.label} should be ${expectedDigits} digits (you entered ${phoneDigits.length})`)
      return
    }

    const domain = email.split('@')[1]?.toLowerCase()
    if (domain && PERSONAL_DOMAINS.has(domain)) {
      setError('Please use a work email address. Personal email providers are not accepted.')
      return
    }

    if (!captchaToken) {
      setError('Please complete the verification')
      return
    }

    setLoading(true)

    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/request-access`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: `${selectedCountry.code} ${phoneNumber.trim()}`,
          tier,
          use_case: useCase.trim(),
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.')
        setCaptchaToken(null)
        turnstileRef.current?.reset()
      } else {
        setSubmitted(true)
      }
    } catch {
      setError('Network error. Please try again.')
      setCaptchaToken(null)
      turnstileRef.current?.reset()
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={handleClose}>
      <div
        className="bg-white rounded-xl border border-gray-200 w-full max-w-md shadow-sm max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-0">
          <h2 className="text-lg font-semibold text-gray-900">
            {submitted ? 'Request Submitted' : 'Request Access'}
          </h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <div className="px-6 pb-6 pt-4">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#f7ffe6' }}>
                <CheckCircle2 size={24} style={{ color: '#65a300' }} />
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                A team member will review your request and respond within <strong>1 business day</strong>.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                Please click the link in your email to verify your email address and start the review process.
              </p>
              <Button
                onClick={handleClose}
                className="bg-black text-white hover:bg-gray-800 font-medium rounded-lg px-8"
              >
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-gray-500 mb-2">
                Tell us about your use case and we'll get you set up.
              </p>

              <div>
                <Label htmlFor="ra-name" className="text-sm text-gray-700">Full name <span className="text-red-400">*</span></Label>
                <Input
                  id="ra-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-1 border-gray-200"
                  placeholder="Jane Smith"
                />
              </div>

              <div>
                <Label htmlFor="ra-email" className="text-sm text-gray-700">Work email <span className="text-red-400">*</span></Label>
                <Input
                  id="ra-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 border-gray-200"
                  placeholder="jane@company.com"
                />
              </div>

              <div>
                <Label htmlFor="ra-phone" className="text-sm text-gray-700">Phone number <span className="text-red-400">*</span></Label>
                <div className="flex gap-2 mt-1">
                  <div className="relative" ref={countryDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                      className="flex items-center gap-1.5 border border-gray-200 rounded-md px-2.5 py-2 text-sm bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900 h-9 shrink-0"
                    >
                      <span>{selectedCountry.flag}</span>
                      <span className="text-gray-700">{selectedCountry.code}</span>
                      <ChevronDown size={14} className="text-gray-400" />
                    </button>
                    {countryDropdownOpen && (
                      <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-56 overflow-y-auto">
                        {COUNTRY_CODES.map((c, i) => (
                          <button
                            key={`${c.code}-${i}`}
                            type="button"
                            onClick={() => {
                              setSelectedCountryIdx(i)
                              setCountryDropdownOpen(false)
                              setPhoneNumber('')
                            }}
                            className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2 hover:bg-gray-50 ${
                              i === selectedCountryIdx ? 'bg-gray-50 font-medium' : ''
                            }`}
                          >
                            <span>{c.flag}</span>
                            <span className="text-gray-900">{c.label}</span>
                            <span className="text-gray-400 ml-auto">{c.code}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <Input
                    id="ra-phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                    className="border-gray-200 flex-1"
                    placeholder={selectedCountry.placeholder}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="ra-tier" className="text-sm text-gray-700">Access tier <span className="text-red-400">*</span></Label>
                <select
                  id="ra-tier"
                  value={tier}
                  onChange={(e) => setTier(e.target.value as 'starter' | 'growth' | 'enterprise')}
                  className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                >
                  <option value="starter">Starter — $20 / 40 lookups</option>
                  <option value="growth">Growth — $250 / 1,800 lookups</option>
                  <option value="enterprise">Enterprise — Custom pricing</option>
                </select>
              </div>

              <div>
                <Label htmlFor="ra-usecase" className="text-sm text-gray-700">Use case <span className="text-red-400">*</span></Label>
                <textarea
                  id="ra-usecase"
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  required
                  rows={3}
                  className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                  placeholder="Briefly describe how you plan to use Aurora's emissions data..."
                />
              </div>

              <div className="flex justify-center">
                <Turnstile
                  ref={turnstileRef}
                  siteKey={TURNSTILE_SITE_KEY}
                  onSuccess={(token) => setCaptchaToken(token)}
                  onExpire={() => setCaptchaToken(null)}
                  options={{ theme: 'light', size: 'normal' }}
                />
              </div>

              {error && (
                <div className="rounded-lg bg-red-50 border border-red-100 p-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading || !captchaToken}
                className="w-full bg-black text-white hover:bg-gray-800 h-10 text-sm font-medium"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Submit Request'
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
