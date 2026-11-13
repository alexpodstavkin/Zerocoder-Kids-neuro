import type { Metadata } from 'next'
import Script from 'next/script'
import localFont from 'next/font/local'
import FreshCheck from '@/components/FreshCheck'
import './globals.css'

const manrope = localFont({
  src: [
    { path: './fonts/875ae681bfde4580-s.p.woff2', weight: '400 800', style: 'normal' },
    { path: './fonts/4c9affa5bc8f420e-s.p.woff2', weight: '400 800', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Бесплатные уроки по IT-профессиям для детей 8–15 лет | Зерокодер',
  description: 'Выберите один бесплатный урок для ребёнка 8–15 лет по разработке игр, программированию или работе с нейросетями. Онлайн, один на один с преподавателем.',
  openGraph: {
    title: 'Бесплатные уроки по IT-профессиям для детей 8–15 лет',
    description: 'Один бесплатный урок с преподавателем на выбор: разработка игр, программирование или работа с нейросетями.',
    locale: 'ru_RU',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={manrope.variable}>
      <head>
        <FreshCheck />

        {/* Яндекс Метрика — общий счётчик лендов kids.zerocoder.ru */}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
(function(m,e,t,r,i,k,a){
  m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window, document,'script','https://mc.yandex.ru/metrika/tag.js', 'ym');
ym(72085663, 'init', {clickmap:true, referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
          `}
        </Script>

        {/* Пиксель VK (Top.Mail.Ru) */}
        <Script id="top-mail-ru" strategy="afterInteractive">
          {`
var _tmr = window._tmr || (window._tmr = []);
_tmr.push({id: "3739769", type: "pageView", start: (new Date()).getTime()});
(function (d, w, id) {
  if (d.getElementById(id)) return;
  var ts = d.createElement("script"); ts.type = "text/javascript"; ts.async = true; ts.id = id;
  ts.src = "https://top-fwz1.mail.ru/js/code.js";
  var f = function () {var s = d.getElementsByTagName("script")[0]; s.parentNode.insertBefore(ts, s);};
  if (w.opera == "[object Opera]") { d.addEventListener("DOMContentLoaded", f, false); } else { f(); }
})(document, window, "tmr-code");
          `}
        </Script>
      </head>
      <body className="font-sans text-ink antialiased">
        {children}

        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://mc.yandex.ru/watch/72085663" style={{ position: 'absolute', left: '-9999px' }} alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://top-fwz1.mail.ru/counter?id=3739769;js=na"
              style={{ position: 'absolute', left: '-9999px' }}
              alt="Top.Mail.Ru"
            />
          </div>
        </noscript>
      </body>
    </html>
  )
}
