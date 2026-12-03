import {
  FAQ,
  ReviewsHero,
  ReviewsMethodology,
  ReviewsRating,
  ReviewsList,
} from "@/widgets";

import { loadMessages, Seo } from "@/shared";

export default function Reviews() {
  return (
    <>
      <Seo title="Отзывы" />
      <ReviewsHero />
      <ReviewsMethodology />
      <ReviewsRating />
      <ReviewsList />
      <FAQ variant="main" />
    </>
  );
}

export async function getServerSideProps({ locale }: { locale: string }) {
  const messages = await loadMessages(locale);

  return {
    props: {
      messages,
    },
  };
}
