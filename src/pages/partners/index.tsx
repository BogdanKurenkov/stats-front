import {
  ComparisonWidget,
  FAQ,
  PartnerInfoWidget,
  PartnersApproach,
  PartnersHero,
} from "@/widgets";

import { Seo, type NextPageWithLayout, loadMessages } from "@/shared";

const PartnersPage: NextPageWithLayout = () => {
  return (
    <>
      <Seo title="Прогнозы" />
      <PartnersHero />
      <PartnerInfoWidget />
      <ComparisonWidget />
      <PartnersApproach />
      <FAQ variant="partners" />
    </>
  );
};

PartnersPage.layout = "main";

export default PartnersPage;

export async function getServerSideProps({ locale }: { locale: string }) {
  const messages = await loadMessages(locale);

  return {
    props: {
      messages,
    },
  };
}
