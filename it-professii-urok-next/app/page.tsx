import { asset } from '@/lib/asset'
import Image from 'next/image'
import { Countdown } from '@/components/Countdown'
import { GetCourseWidget } from '@/components/GetCourseWidget'
import { Footer } from '@/components/Footer'

// Неразрывные пробелы после коротких слов (предлоги/союзы), чтобы они не висели в конце строки.
function t(s: string): string {
  return s.replace(/(?<=^|[\s(«\u00a0])([А-Яа-яЁёA-Za-z0-9]{1,2}) /g, '$1\u00a0').replace(/ —/g, '\u00a0—')
}

// Один бесплатный урок на выбор: игры, программирование или нейросети.
const LETTER = [
  'Ребёнку нравятся игры и компьютеры, но вы не знаете, какое направление выбрать для его развития? Хочется, чтобы ему было интересно и он не бросил занятия через неделю. Бесплатный урок поможет познакомиться с выбранным направлением на практике и понять, что увлекает ребёнка.',
  'На занятии он будет выполнять задания вместе с преподавателем, задавать вопросы и сразу видеть результат своей работы. Опыт программирования не требуется. Педагог посмотрит, как ребёнок справляется с задачами, что получается лучше и где нужна помощь.',
  'В конце расскажем о дальнейшем обучении. Если захотите продолжить, подарим скидку от 35%. Решение остаётся за вами.',
]

// Вёрстка повторяет zero-блок образца (zerocoder.ru/free-lesson-on-neural-networks-for-children):
// фиксированные размеры на брейкпоинтах Tilda 960+/640/480/320, без масштабирования. Стили — .zb-* в globals.css.
export default function Page() {
  return (
    <>
      <main className="zb-col">
        <Image src={asset('/logo.svg')} alt="Зерокодер" width={1365} height={430} priority className="zb-logo" />

        <div className="zb-content">
          <div className="zb-photo">
            <Image
              src={asset('/kids-it-new.webp')}
              alt="Мальчик создаёт свой проект за ноутбуком, мама наблюдает за его работой"
              fill
              priority
              sizes="(max-width: 479px) 95vw, 760px"
              className="object-cover"
            />
          </div>

          <div className="zb-hero-row">
            <Countdown />
            <a href="#form" className="zb-pill">
              Выбрать бесплатный урок
            </a>
          </div>

          <h1 className="zb-h1">
            <span className="zb-hl">
              {t('Бесплатные уроки по IT-профессиям')}
            </span>
            {' '}<span className="zb-mnw">для&nbsp;детей 8–15&nbsp;лет</span>
          </h1>

          <div className="zb-blue">
            <Image src={asset('/rocket.svg')} alt="" width={50} height={50} className="zb-rocket" />
            <p>
              {t(
                'Вашему ребёнку доступны индивидуальные бесплатные уроки по разработке игр, программированию и работе с нейросетями. Выберите один урок, который больше всего соответствует его интересам. Вместе с педагогом ребёнок создаст свой первый IT-проект, а вы получите первые рекомендации: какие навыки развивать и к каким IT-профессиям присмотреться.',
              )}
            </p>
          </div>

          <div className="zb-letter">
            {LETTER.map((p, i) => (
              <p key={i}>{t(p)}</p>
            ))}
            <p className="italic">
              {t(
                'P.S. Урок проходит онлайн, из дома. Оставьте заявку ниже — мы свяжемся с вами, поможем выбрать направление с учётом возраста и интересов ребёнка и подберём удобное время.',
              )}
            </p>
          </div>

          <div id="form" className="zb-form">
            <GetCourseWidget />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
