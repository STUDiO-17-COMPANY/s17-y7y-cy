import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/metadata";
import { contactLensBrands, lensBrands } from "@/lib/brands";
import { site } from "@/lib/site";

const services = {
  "eye-exams": {
    "key": "exam",
    "image": "/carousel-images/STOREGENERIC1.jpg",
    "en": {
      "title": "Eye exams in Limassol",
      "description": "Book an eye examination at Phós Optics in Agios Athanasios. We check vision and eye health for children and adults.",
      "sections": [
        {
          "heading": "What does the examination cover?",
          "body": "We check how clearly you see at different distances and assess your eye health. Tell us when you notice a change, whether it’s reading a menu, working at a screen or looking at road signs."
        },
        {
          "heading": "Before your appointment",
          "body": "Bring the glasses you use most often and any recent prescription. For a child’s visit, mention any difficulty seeing the board or reading up close. Call ahead to confirm when the optometrist is available."
        }
      ]
    },
    "el": {
      "title": "Εξέταση όρασης στη Λεμεσό",
      "description": "Κλείστε ραντεβού για εξέταση όρασης στον Άγιο Αθανάσιο. Στη Phós Optics εξετάζουμε παιδιά και ενήλικες.",
      "sections": [
        {
          "heading": "Τι περιλαμβάνει η εξέταση;",
          "body": "Ελέγχουμε πόσο καθαρά βλέπετε σε διαφορετικές αποστάσεις και αξιολογούμε την υγεία των ματιών σας. Πείτε μας πότε παρατηρείτε δυσκολία, για παράδειγμα όταν διαβάζετε, χρησιμοποιείτε υπολογιστή ή κοιτάζετε τις πινακίδες στον δρόμο."
        },
        {
          "heading": "Πριν από το ραντεβού",
          "body": "Φέρτε τα γυαλιά που φοράτε συνήθως και την πιο πρόσφατη συνταγή σας, αν υπάρχει. Αν η εξέταση αφορά παιδί, αναφέρετε τυχόν δυσκολίες στον πίνακα ή στο διάβασμα. Καλέστε μας για να επιβεβαιώσετε τη διαθεσιμότητα του οπτομέτρη."
        }
      ]
    },
    "ru": {
      "title": "Проверка зрения в Лимасоле",
      "description": "Запишитесь на проверку зрения в Phós Optics в районе Агиос-Атанасиос. Мы принимаем взрослых и детей.",
      "sections": [
        {
          "heading": "Что входит в проверку?",
          "body": "Мы проверяем остроту зрения на разных расстояниях и оцениваем состояние глаз. Расскажите, когда вы замечаете изменения, например при чтении, работе за компьютером или за рулём."
        },
        {
          "heading": "Перед визитом",
          "body": "Возьмите с собой очки, которыми чаще всего пользуетесь, и последний рецепт, если он есть. Если вы записываете ребёнка, расскажите, хорошо ли он видит доску и текст в книге. Позвоните заранее, чтобы уточнить часы приёма оптометриста."
        }
      ]
    }
  },
  "glasses-and-lenses": {
    "key": "frames",
    "image": "/carousel-images/prada.jpg",
    "en": {
      "title": "Prescription glasses in Limassol",
      "description": "Try on optical frames and sunglasses at Phós Optics. Compare prescription lenses from Hoya, Essilor and Zeiss in our Limassol store.",
      "sections": [
        {
          "heading": "Start with the fit",
          "body": "Try the frame while looking down and turning your head. If your current pair slips, presses behind the ears or touches your cheeks, bring it along so we can compare the fit."
        },
        {
          "heading": "Which lenses should I ask about?",
          "body": "Tell us where you use your glasses most. Reading, computer work and driving call for different viewing distances. If you spend time outdoors, ask about sunglasses made to your prescription."
        }
      ]
    },
    "el": {
      "title": "Γυαλιά οράσεως στη Λεμεσό",
      "description": "Δοκιμάστε σκελετούς και γυαλιά ηλίου στη Phós Optics. Συγκρίνετε φακούς οράσεως Hoya, Essilor και Zeiss στο κατάστημά μας στη Λεμεσό.",
      "sections": [
        {
          "heading": "Ξεκινήστε από την εφαρμογή",
          "body": "Δοκιμάστε τον σκελετό κοιτάζοντας προς τα κάτω και γυρίζοντας το κεφάλι. Αν τα γυαλιά σας γλιστρούν, πιέζουν πίσω από τα αυτιά ή ακουμπούν στα μάγουλα, φέρτε τα μαζί σας για να συγκρίνουμε την εφαρμογή."
        },
        {
          "heading": "Ποιους φακούς να επιλέξω;",
          "body": "Πείτε μας πότε φοράτε συχνότερα τα γυαλιά σας. Το διάβασμα, η εργασία στον υπολογιστή και η οδήγηση απαιτούν διαφορετικές αποστάσεις όρασης. Αν περνάτε χρόνο έξω, ρωτήστε μας για γυαλιά ηλίου με τους βαθμούς σας."
        }
      ]
    },
    "ru": {
      "title": "Очки по рецепту в Лимасоле",
      "description": "Примерьте оправы и солнцезащитные очки в Phós Optics в Лимасоле. Сравните очковые линзы Hoya, Essilor и Zeiss.",
      "sections": [
        {
          "heading": "Как сидит оправа?",
          "body": "Посмотрите вниз и поверните голову. Если ваши очки сползают, давят за ушами или касаются щёк, возьмите их с собой, чтобы мы могли сравнить посадку."
        },
        {
          "heading": "Какие линзы выбрать?",
          "body": "Расскажите, где вы чаще всего носите очки. При чтении, работе за компьютером и вождении расстояние до предметов разное. Для солнечных дней можно подобрать солнцезащитные очки по вашему рецепту."
        }
      ]
    }
  },
  "contact-lenses": {
    "key": "contacts",
    "image": "/carousel-images/STOREGENERIC1.jpg",
    "en": {
      "title": "Contact lenses in Limassol",
      "description": "Visit Phós Optics for contact lens fitting in Limassol. Ask about daily, monthly, toric and multifocal lenses.",
      "sections": [
        {
          "heading": "First time wearing lenses?",
          "body": "Tell us how often you plan to wear them. You might want lenses just for sport or for most of the working week. We can compare daily and monthly options and discuss fitting for astigmatism or multifocal vision."
        },
        {
          "heading": "Looking for your usual lenses?",
          "body": "Bring the box or a clear photo of its label. The brand, lens type and measurements help us identify the exact pair. Call before visiting to check availability for your prescription."
        }
      ]
    },
    "el": {
      "title": "Φακοί επαφής στη Λεμεσό",
      "description": "Επισκεφθείτε τη Phós Optics για εφαρμογή φακών επαφής στη Λεμεσό. Ρωτήστε μας για ημερήσιους, μηνιαίους, αστιγματικούς και πολυεστιακούς φακούς.",
      "sections": [
        {
          "heading": "Πρώτη φορά με φακούς επαφής;",
          "body": "Πείτε μας πόσο συχνά σκοπεύετε να τους φοράτε, για παράδειγμα μόνο όταν αθλείστε ή καθημερινά στη δουλειά. Μαζί θα συγκρίνουμε ημερήσιους και μηνιαίους φακούς και θα συζητήσουμε επιλογές για αστιγματισμό ή πρεσβυωπία."
        },
        {
          "heading": "Ψάχνετε τους φακούς που ήδη φοράτε;",
          "body": "Φέρτε τη συσκευασία ή μια καθαρή φωτογραφία της ετικέτας. Η μάρκα, ο τύπος και οι παράμετροι του φακού μάς βοηθούν να βρούμε το ακριβές προϊόν. Καλέστε μας πριν έρθετε για να ελέγξουμε τη διαθεσιμότητα στους βαθμούς σας."
        }
      ]
    },
    "ru": {
      "title": "Контактные линзы в Лимасоле",
      "description": "Подбор контактных линз в Phós Optics в Лимасоле. Узнайте об однодневных, ежемесячных, торических и мультифокальных линзах.",
      "sections": [
        {
          "heading": "Выбираете линзы впервые?",
          "body": "Расскажите, как часто вы планируете носить линзы, например только на тренировках или каждый рабочий день. Мы сравним однодневные линзы и линзы ежемесячной замены, обсудим варианты при астигматизме и мультифокальные линзы."
        },
        {
          "heading": "Ищете привычные линзы?",
          "body": "Принесите упаковку или чёткую фотографию этикетки. Марка, тип и параметры помогут нам найти нужную модель. Перед визитом позвоните и уточните, есть ли в наличии линзы с вашими параметрами."
        }
      ]
    }
  }
} as const;

type Params = { params: Promise<{ locale: Locale; service: string }> };

function findService(slug: string) {
  if (!Object.hasOwn(services, slug)) notFound();
  return services[slug as keyof typeof services];
}

export function generateStaticParams() {
  return Object.keys(services).map((service) => ({ service }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, service } = await params;
  if (!routing.locales.includes(locale)) notFound();
  const copy = findService(service)[locale];
  return buildMetadata({
    locale,
    path: "/services/" + service,
    title: copy.title + " | Phós Optics",
    description: copy.description,
  });
}

export default async function ServicePage({ params }: Params) {
  const { locale, service } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const entry = findService(service);
  const copy = entry[locale];
  const t = await getTranslations("services");
  const nav = await getTranslations("nav");
  const brands = entry.key === "contacts" ? contactLensBrands : lensBrands;

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-12 md:pt-40">
      <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <section className="min-w-0">
          <Link href="/#services" className="hover-trigger text-xs uppercase tracking-widest text-phos-charcoal hover:underline">
            ← {t("eyebrow")}
          </Link>
          <h1 className="mb-6 mt-8 font-display text-4xl font-light leading-tight md:text-6xl">{copy.title}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-phos-charcoal">{copy.description}</p>
          <div className="mb-12 mt-7 flex flex-wrap items-center gap-6">
            <a href={entry.key === "exam" ? site.bookingUrl : site.phoneHref}
               className="hover-trigger rounded-full bg-phos-black px-6 py-3 text-sm text-white hover:bg-phos-charcoal">
              {entry.key === "exam" ? nav("bookExam") : site.phone}
            </a>
            <Link href="/contact" className="hover-trigger text-sm underline underline-offset-4">{nav("contact")} ↗</Link>
          </div>
          {copy.sections.map(({ heading, body }) => (
            <section key={heading} className="border-t border-gray-300 py-6">
              <h2 className="mb-3 font-display text-2xl md:text-3xl">{heading}</h2>
              <p className="leading-7 text-phos-charcoal">{body}</p>
            </section>
          ))}
        </section>
        <aside className="overflow-hidden rounded-2xl bg-white">
          <Image src={entry.image} width={960} height={720} alt="" priority
            sizes="(min-width: 1024px) 42vw, 95vw" className="aspect-[4/3] w-full object-cover" />
          <div className="space-y-5 p-7 md:p-9">
            <h2 className="font-display text-2xl">{entry.key === "exam" ? t("exam.title") : t(entry.key + ".brandsLabel")}</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-phos-charcoal">
              {(entry.key === "exam" ? t.raw("exam.features") as string[] : brands.map(b => b.name)).map(name => <li key={name}>{name}</li>)}
            </ul>
            {entry.key === "frames" && <Link href="/brands" className="hover-trigger inline-block underline underline-offset-4">{nav("brands")} ↗</Link>}
            <div className="flex flex-col items-start gap-2 border-t border-gray-200 pt-5 text-sm">
              <strong>{site.name}</strong>
              <a className="hover-trigger hover:underline" href={site.mapsUrl}>{site.address.street}, {site.address.postalCode} {site.address.locality} ↗</a>
              <a className="hover-trigger hover:underline" href={site.phoneHref}>{site.phone}</a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
