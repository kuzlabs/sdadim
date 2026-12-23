/** Английские версии правовых документов: /legal/en/<tab>. Смысл — как в legal.ts, править вместе. */
import type { LegalDoc } from "@/data/legal";
import { ACCESS_MONTHS, COURSE, getPlans, INDIVIDUAL_PLANS } from "@/lib/plans";
import type { LegalTab } from "@/lib/seo";
import { BOOK_FACTS, BOOK_PRICE } from "@/lib/uchebnik";

const [theory, pro, vip] = getPlans();
const [duo, solo] = INDIVIDUAL_PLANS;

export const CONTENT_EN: Record<LegalTab, LegalDoc> = {
  terms: {
    title: "Terms and Conditions",
    updated: "Last updated: 23 December 2026",
    sections: [
      {
        title: "1. Who we are",
        body: "Sdadim.eu is a project of Skilyapp, based in Tarragona, Spain (“we”). These terms apply to anyone who buys our digital textbook or our online course (“you”). Contact: support@skilyapp.com.",
      },
      {
        title: "2. What we sell",
        body: `Digital textbook: an interactive web textbook on Spanish road rules, in Russian, our own original product. It has 10 topics, ${BOOK_FACTS.questions} practice questions with explanations and ${BOOK_FACTS.exercises} interactive exercises, runs in the Skilyapp web application on phone and computer, and can be printed. The first section of every topic is free to read before purchase.\n\nOnline course: ${COURSE.lessons} live online lessons in Russian with a teacher, with homework, lesson recordings, access to Skilyapp Premium and the digital textbook.\n\nThe textbook and the course are separate products. You can buy the textbook without the course.`,
      },
      {
        title: "3. What we do not do",
        body: "We are not a driving school or an official examination centre, and we are not affiliated with the Dirección General de Tráfico (DGT). We do not issue certificates, diplomas or driving licences, do not sell exam access or exam results, and do not guarantee that you will pass. Exams are held and licences are issued only by the DGT.",
      },
      {
        title: "4. Prices and payment",
        body: `Digital textbook: €${BOOK_PRICE}, one-time payment, lifetime access including updates, no subscription.\n\nOnline course, one-time payment: Theory €${theory.price}, With support €${pro.price}, VIP €${vip.price}, For two €${duo.price} per person, Individual €${solo.price}.\n\nThe price is fixed at the moment of payment. Card payments for the textbook are processed by Paddle.com, which is the Merchant of Record for the order: it takes the payment, handles VAT, issues the receipt and helps with order enquiries and refunds. Paddle’s Buyer Terms also apply to those orders.`,
      },
      {
        title: "5. Delivery",
        body: `Textbook: access opens online once the payment is confirmed, nothing is shipped.\n\nCourse: after payment you get access to the materials and an invitation to the private chat. Group lessons are held in Zoom twice a week, ${COURSE.hours} hours each. For individual formats the schedule is agreed with you.`,
      },
      {
        title: "6. Copyright and use",
        body: "The textbook, lessons and recordings are our original work. You get a personal licence to use them. Do not copy, publish, resell or share them or your account with others.",
      },
      {
        title: "7. Force majeure",
        body: "Neither party is liable for failure caused by circumstances beyond its control. In that case lessons are moved to the nearest possible time.",
      },
      {
        title: "8. Applicable law",
        body: "Spanish law applies. Disputes are heard by the courts of Tarragona, Spain, unless the law gives you, as a consumer, the right to go to the courts where you live. Nothing in these terms limits your mandatory consumer rights.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: 23 December 2026",
    sections: [
      {
        title: "What we collect",
        body: "Course enquiries: your name, phone number or Telegram account. Textbook purchase: your email and the order status. Card details are entered in the Paddle window, and we never see or store them. Website visits: usage statistics collected by Yandex Metrica.",
      },
      {
        title: "Why we use it",
        body: "To give you access to what you bought, to contact you about your course or order, to send learning materials and to improve the website. We do not sell personal data.",
      },
      {
        title: "Who processes it for us",
        body: "Only the services needed to run the website and the course: Paddle (payments and receipts), Supabase (database, EU region), Vercel (hosting), Telegram (chat and enrolment), Zoom (lessons), Yandex Metrica (visit statistics).",
      },
      {
        title: "Storage and deletion",
        body: "We delete your data within 30 days of your request, except for data the law obliges us or the payment provider to keep, such as payment records.",
      },
      {
        title: "Your rights",
        body: "You may ask for a copy of your data, its correction or deletion, or object to its use. Write to support@skilyapp.com. You may also complain to the Spanish data protection authority, AEPD (aepd.es).",
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    updated: "Last updated: 23 December 2026",
    sections: [
      {
        title: "What cookies are",
        body: "Cookies are small files saved in your browser when you visit a website. They help it remember your preferences and work better.",
      },
      {
        title: "What we use",
        body: "Browser storage for site settings, such as the light or dark theme and your progress in the word trainer, and Yandex Metrica cookies for visit statistics. If you open the payment window, Paddle sets its own cookies to process the payment and prevent fraud.",
      },
      {
        title: "How to turn them off",
        body: "You can block or delete cookies in your browser settings. Some features of the website may then stop working.",
      },
    ],
  },
  subscription: {
    title: "Access Terms",
    updated: "Last updated: 23 December 2026",
    sections: [
      {
        title: "Digital textbook",
        body: "Bought separately or included in a course, the textbook stays yours for life, with all future updates at no extra charge.",
      },
      {
        title: "Course materials",
        body: `Course plans include lesson recordings and Skilyapp Premium for a fixed period counted from the first lesson: Theory ${ACCESS_MONTHS.theory} months, With support ${ACCESS_MONTHS.pro} months, VIP and individual formats ${ACCESS_MONTHS.vip} months. Access to them then ends without any automatic charge. If the course was paid for before 24 December 2026 and the terms on that day gave a longer period, the longer period applies.`,
      },
      {
        title: "Extending access",
        body: "After the period ends you can buy a Skilyapp subscription separately at the current price.",
      },
      {
        title: "Sharing access",
        body: "Access is personal and may not be passed on to other people.",
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    updated: "Last updated: 23 December 2026",
    sections: [
      {
        title: "Digital textbook: 14 days, no questions asked",
        body: "You can get a full refund within 14 days of purchase, for any reason, even if you have already opened the textbook. Access to the textbook closes after the refund.",
      },
      {
        title: "Online course",
        body: "You can get a full refund within 14 days of payment if the lessons of your group have not started yet. Once the group lessons have started, or after your first individual lesson or consultation, the course is not refunded, except where the law gives you that right.",
      },
      {
        title: "How to request a refund",
        body: "Write to support@skilyapp.com with the subject “Refund”, stating the email and date of the payment. We reply within 3 business days. If you paid by card through Paddle, you can also request a refund at paddle.net.",
      },
      {
        title: "When the money arrives",
        body: "We send the refund to the original payment method within 14 days of your request at the latest. Your bank may need a few more days to show it.",
      },
      {
        title: "Your legal rights",
        body: "This policy does not limit the rights consumers have under EU and Spanish law, including the right of withdrawal and rights in case of a faulty product. We always refund duplicate and mistaken charges.",
      },
    ],
  },
};
