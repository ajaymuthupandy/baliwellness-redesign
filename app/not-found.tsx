import PageHero from "@/components/PageHero";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <PageHero title="This page is still being discovered" subtitle="It may have moved — explore our venues instead." image="/images/retreat-centers/IMG_6220-werb-site-HERO.jpg" tall>
      <div className="flex flex-wrap gap-3">
        <Button href="/" variant="light">
          Home
        </Button>
        <Button href="/retreat-venues" variant="outline">
          Retreat venues
        </Button>
      </div>
    </PageHero>
  );
}
