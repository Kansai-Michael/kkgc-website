import TimetablePage from "@/components/TimetablePage";
import type { MoreInfoContent } from "@/components/TimetablePage";

const OLD = "/images";
const BOOKING_URL = "https://app.kihonsoft.au/book/1st-lesson-bookings";
const WAITLIST_URL = "https://app.kihonsoft.au/f/2k5h9knj";

export const metadata = { title: "Cubs Class Timetable | Kansai Karate Gold Coast", description: "Cubs class times for ages 3–4 at Kansai Karate Gold Coast, Upper Coomera. Mon, Wed & Sat sessions available. Book your child's FREE first lesson today.", alternates: { canonical: "/programs/cubs/timetable" }, robots: { index: false, follow: true } };

const moreInfo: MoreInfoContent = {
  shineHeading: "Are you ready for your child to shine?",
  shineFeatures: [
    {
      title: "Self Esteem",
      body: "It's impossible for your child to try new things and not have challenges. But at Cubs, we give them challenges on purpose. As they slowly overcome these challenges, their self esteem solidifies, becoming a rock solid foundation of their lives.",
    },
    {
      title: "Team Work",
      body: "Learning to interact with others and work towards a common goal is extremely important, and kids in Cubs do exactly that! Working together with peers helps kids cultivate interpersonal skills that will benefit them for life!",
    },
    {
      title: "Leadership",
      body: "Your child will be surrounded by positive leadership examples in class, and this matters! It can be difficult for young children to know how to choose positive actions when they're with peers. But if they're enrolled in Cubs, they'll learn firsthand how to be a positive example in their own lives!",
    },
  ],
  dividerPhoto: `${OLD}/IMG_5205-scaled.jpg`,
  classHeading: "What do kids do in Cubs classes?",
  classIntro: "Most parents understand traditional sports. There will be practices, games, and you'll have to bring snacks at least once! But what is Cubs like?",
  classItems: [
    {
      title: "Warm Ups & Stretching",
      body: "We don't just stretch to prevent injury, we stretch to increase performance, flexibility, strength and overall muscle capacity. You might not know it, but kids love to stretch, especially when they can see the results!",
    },
    {
      title: "Skill Work",
      body: "Your new karate kid will be creating deep connections between their minds and body as they learn new, amazing skills. Not just kicks and punches, but foundational movement skills that will help them realize their full physical potential.",
    },
    {
      title: "Disguising Repetition",
      body: "Youth Cubs members take their new skills to \"real work\" application by executing (super fun) technique drills that help embed the learning into their muscle memory.",
    },
    {
      title: "Partner and Team Work",
      body: "Students are often given challenges and drills to complete with partners and larger teams. This creates an opportunity for them to learn to interact positively with other children, effectively communicate their ideas, and be pushed by their teams to do their absolute best.",
    },
  ],
  classPhoto: `${OLD}/Cubs-1.jpg`,
  faqs: [
    {
      q: "Can we try it before signing up?",
      a: "Yes! Our trial offers and available spaces are updated on this page regularly. Just click one of the buttons on this page to see available spaces.",
    },
    {
      q: "If we like it, how do we sign up?",
      a: "After your child's trial, we'll all know if it was the right activity for them. If it is, we'll walk you through getting started at Kansai Karate. If you have questions, don't worry — we'll reach out before your child's trial to be sure you're 100% ready!",
    },
    {
      q: "How many classes do we attend?",
      a: "We recommend a minimum of two classes per week for Cubs. Two sessions gives little ones the repetition they need to build new habits and get comfortable in the dojo. Most families find their kids are quickly asking to come more often.",
    },
  ],
  closingStatement:
    "Cubs is the character enriching, healthy life building, super fun program every parent wishes their child could have.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kansaikarategoldcoast.com.au" },
    { "@type": "ListItem", "position": 2, "name": "Cubs Karate", "item": "https://kansaikarategoldcoast.com.au/programs/cubs" },
    { "@type": "ListItem", "position": 3, "name": "Cubs Class Timetable" },
  ],
};

export default function CubsTimetable() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <TimetablePage
      name="Cubs"
      slug="cubs"
      heroImg={`${OLD}/cub3.jpg`}
      headline="Unleash your child's inner superhero at Cubs!"
      subheadline="Cubs is for ages 3–4. Book a FREE First Lesson and see your little one shine."
      cubsGrid
      bookingIframeUrl={BOOKING_URL}
      waitlist={{
        heading: "Can't find a spot that suits you?",
        body:
          "Our Cubs classes are very popular, and we deliberately keep numbers small so every child gets " +
          "the attention they deserve from our experienced instructors. If none of the current times suit " +
          "you, join our waiting list and we'll be in touch the moment a space opens up. We're also adding " +
          "extra Cubs classes soon — including new Tuesday and Thursday afternoon sessions.",
        buttonLabel: "Add me to the wait list",
        url: WAITLIST_URL,
      }}
      moreInfo={moreInfo}
    />
    </>
  );
}
