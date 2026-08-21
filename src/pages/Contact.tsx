import { MessageCircle, Phone, MapPin, Clock, ExternalLink } from 'lucide-react'
import { storeConfig } from '../data/config'

export default function Contact() {
  const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=Hola%2C%20quisiera%20información%20sobre%20sus%20llantas.`

  return (
    <div className="min-h-full px-4 py-6 pb-10">
      {/* Store identity */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-20 h-20 rounded-full bg-surface border border-border flex items-center justify-center mb-4">
          <span className="font-display text-3xl font-black text-white tracking-tight">
            {storeConfig.name.slice(0, 2)}
          </span>
        </div>
        <h1 className="font-display text-3xl font-black text-white tracking-widest uppercase mb-1">
          {storeConfig.name}
        </h1>
        <p className="text-zinc-500 text-sm">{storeConfig.tagline}</p>
      </div>

      {/* Primary CTA buttons */}
      <div className="flex flex-col gap-3 mb-8">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-base tracking-widest py-4 rounded-xl transition-colors"
        >
          <MessageCircle size={22} />
          ESCRIBIR POR WHATSAPP
        </a>
        <div className="grid grid-cols-2 gap-3">
          <a
            href={`tel:${storeConfig.phone}`}
            className="flex items-center justify-center gap-2 border border-border hover:border-border2 bg-surface text-zinc-300 font-display font-bold text-sm tracking-widest py-3.5 rounded-xl transition-colors"
          >
            <Phone size={18} />
            LLAMAR
          </a>
          <a
            href={storeConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-border hover:border-border2 bg-surface text-zinc-300 font-display font-bold text-sm tracking-widest py-3.5 rounded-xl transition-colors"
          >
            <ExternalLink size={18} />
            INSTAGRAM
          </a>
        </div>
      </div>

      {/* Contact info cards */}
      <div className="space-y-3 mb-8">
        <div className="bg-surface border border-border rounded-xl p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-none">
            <MessageCircle size={18} className="text-accent" />
          </div>
          <div>
            <p className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase mb-1">WhatsApp</p>
            <p className="text-zinc-200 font-semibold">{storeConfig.whatsapp}</p>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-surface2 flex items-center justify-center flex-none">
            <Phone size={18} className="text-zinc-400" />
          </div>
          <div>
            <p className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase mb-1">Teléfono</p>
            <p className="text-zinc-200 font-semibold">{storeConfig.phone}</p>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-surface2 flex items-center justify-center flex-none">
            <Instagram size={18} className="text-zinc-400" />
          </div>
          <div>
            <p className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase mb-1">Instagram</p>
            <a
              href={storeConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-200 font-semibold flex items-center gap-1 hover:text-accent transition-colors"
            >
              {storeConfig.instagram} <ExternalLink size={12} />
            </a>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-surface2 flex items-center justify-center flex-none">
            <MapPin size={18} className="text-zinc-400" />
          </div>
          <div>
            <p className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase mb-1">Dirección</p>
            <p className="text-zinc-200 font-semibold">{storeConfig.address}</p>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-surface2 flex items-center justify-center flex-none">
            <Clock size={18} className="text-zinc-400" />
          </div>
          <div>
            <p className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase mb-1">Horarios</p>
            <p className="text-zinc-200 text-sm leading-relaxed">
              {storeConfig.schedule.weekdays}<br/>
              {storeConfig.schedule.saturday}<br/>
              <span className="text-zinc-500">{storeConfig.schedule.sunday}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden mb-6">
        <div className="h-48 bg-surface2 flex flex-col items-center justify-center">
          <MapPin size={32} className="text-dim mb-2" />
          <p className="text-zinc-600 text-xs font-display font-bold tracking-widest">MAPA — REEMPLAZAR CON GOOGLE MAPS</p>
          <p className="text-zinc-700 text-xs mt-1">{storeConfig.address}</p>
        </div>
        <div className="p-3">
          <a
            href={`https://maps.google.com?q=${encodeURIComponent(storeConfig.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 border border-border rounded-lg text-zinc-400 hover:text-zinc-200 text-xs font-display font-bold tracking-widest transition-colors"
          >
            <ExternalLink size={13} />
            ABRIR EN GOOGLE MAPS
          </a>
        </div>
      </div>
    </div>
  )
}
