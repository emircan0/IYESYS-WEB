import type { Metadata } from 'next'
import { ArrowRight, Briefcase, Clock, Mail, MapPin, Rocket, Wrench } from 'lucide-react'

export const metadata: Metadata = {
  title: 'İletişim',
  description:
    'IYESYS ile iletişime geçin. Demo talepleri, teknik sorular ve iş birliği başvuruları için info@iyesys.com adresine doğrudan e-posta gönderin.',
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: '/contact',
    siteName: 'IYESYS',
    title: 'İletişim | IYESYS',
    description:
      'Demo talepleri, teknik sorular ve iş birliği başvuruları için IYESYS ekibine doğrudan e-posta gönderin.',
  },
}

const EMAIL = 'info@iyesys.com'

function buildMailto(subject: string, body?: string) {
  // URLSearchParams encodes spaces as "+", which mail clients render literally.
  // encodeURIComponent keeps the subject and body readable in every client.
  const query = [`subject=${encodeURIComponent(subject)}`]
  if (body) query.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${EMAIL}?${query.join('&')}`
}

const MESSAGE_TEMPLATE = [
  'Merhaba IYESYS ekibi,',
  '',
  'Firma / Kurum:',
  'İlgili kişi:',
  'Telefon:',
  'İlgilendiğim çözüm:',
  '',
  'Talebim:',
  '',
].join('\r\n')

const PRIMARY_MAILTO = buildMailto('IYESYS - İletişim Talebi', MESSAGE_TEMPLATE)

const topics = [
  {
    icon: Rocket,
    title: 'Demo ve Keşif Görüşmesi',
    desc: 'Sahanıza uygun çözümü birlikte belirleyelim; kısa bir keşif görüşmesiyle başlayalım.',
    subject: 'Demo ve Keşif Görüşmesi Talebi',
  },
  {
    icon: Wrench,
    title: 'Teknik Destek ve Entegrasyon',
    desc: 'Mevcut kamera, otomasyon veya yazılım altyapınızla ilgili teknik sorularınızı iletin.',
    subject: 'Teknik Destek ve Entegrasyon Sorusu',
  },
  {
    icon: Briefcase,
    title: 'İş Birliği ve Tedarik',
    desc: 'Bayilik, tedarik, proje ortaklığı ve kurumsal iş birliği başvuruları için yazın.',
    subject: 'İş Birliği ve Tedarik Talebi',
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-black" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-black">İletişim</span>
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-black md:text-5xl">
            Projenizi birlikte konuşalım
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            Kurumsal çözümlerimiz, demo talepleriniz veya iş birliği fırsatları için doğrudan bize yazın.
            Mesajınız uzman ekibimize ulaşır ve en kısa sürede değerlendirilir.
          </p>
        </div>

        {/* Primary CTA + contact details */}
        <div className="grid gap-6 lg:grid-cols-12">

          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-sm bg-black p-8 sm:p-10 md:p-12">
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-sm bg-white/10 text-white">
                  <Mail className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
                  Bize e-posta gönderin
                </h2>
                <p className="mt-5 max-w-xl leading-relaxed text-slate-300">
                  Butona tıkladığınızda e-posta uygulamanız hazır bir şablonla açılır.
                  Firma bilgilerinizi ve ihtiyacınızı kısaca ekleyip göndermeniz yeterli.
                </p>
              </div>

              <div className="mt-10">
                <a
                  href={PRIMARY_MAILTO}
                  className="group flex w-full items-center justify-between gap-6 rounded-sm bg-white px-6 py-5 transition-colors hover:bg-slate-200 sm:inline-flex sm:w-auto"
                >
                  <span className="flex flex-col text-left">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                      E-posta Gönder
                    </span>
                    <span className="mt-1 text-lg font-bold tracking-tight text-black">{EMAIL}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-black transition-transform group-hover:translate-x-1" />
                </a>
                <p className="mt-6 text-sm font-medium text-slate-400">
                  Hafta içi ulaşan mesajlara genellikle 1 iş günü içinde dönüş yapıyoruz.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <a
              href={`mailto:${EMAIL}`}
              className="group rounded-sm border border-slate-200 bg-white p-6 transition-colors hover:border-black"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-black text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">E-posta</h3>
                  <p className="mt-2 font-bold tracking-tight text-black">{EMAIL}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-black" />
              </div>
            </a>

            <div className="rounded-sm border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-black text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Adres</h3>
                  <p className="mt-2 font-bold tracking-tight text-black">İstanbul, Türkiye</p>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-black text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Destek Saatleri</h3>
                  <p className="mt-2 font-medium leading-relaxed text-slate-600">
                    Pazartesi - Cuma
                    <br />
                    <span className="font-bold text-black">09:00 - 18:00</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Topic shortcuts */}
        <div className="mt-20">
          <h2 className="mb-6 border-b border-slate-200 pb-3 text-sm font-bold uppercase tracking-widest text-slate-400">
            Hangi Konuda Yazmak İstiyorsunuz?
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {topics.map((topic) => {
              const Icon = topic.icon
              return (
                <a
                  key={topic.subject}
                  href={buildMailto(topic.subject, MESSAGE_TEMPLATE)}
                  className="group flex flex-col rounded-sm border border-slate-200 bg-white p-6 transition-colors hover:border-black"
                >
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-sm bg-black text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-black">{topic.title}</h3>
                  <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-slate-600">{topic.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-bold text-black">
                    E-posta ile yazın
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              )
            })}
          </div>
        </div>

        {/* Fallback for users without a mail client handler */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-sm border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
          <p className="text-sm font-medium leading-relaxed text-slate-600">
            E-posta uygulamanız açılmıyor mu? Adresi kopyalayıp bize doğrudan yazabilirsiniz.
          </p>
          <span className="shrink-0 rounded-sm bg-slate-100 px-4 py-2 font-bold tracking-tight text-black">
            {EMAIL}
          </span>
        </div>

      </div>
    </div>
  )
}
