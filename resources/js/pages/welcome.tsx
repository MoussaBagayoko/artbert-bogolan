import Collection from '@/components/site/collection';
import Contact from '@/components/site/contact';
import Hero from '@/components/site/hero';
import History from '@/components/site/history';
import HowToOrder from '@/components/site/how-to-order';
import Infos from '@/components/site/infos';
import PublicLayout from '@/layouts/public-layout';

export default function Welcome() {
  return (
    <PublicLayout
      title="Yeleen-creation - Vêtements traditionnels à Bamako"
      description="Boutique de vêtements traditionnels en bogolan à Bamako, Mali. Commande par téléphone."
    >
      <Hero />
      <Collection />
      <History />
      <HowToOrder />
      <Infos />
      <Contact />
    </PublicLayout>
  );
}