import { LOOKBOOK_ITEMS } from '../../data/home';
import { CurvedArchive } from '../motion/CurvedArchive';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function LookbookSection() {
  return (
    <section className="bg-hs-surface-alt pt-20 tablet:pt-[100px] desktop:pt-[140px]">
      <div className="hs-outer pb-8 tablet:pb-10 desktop:pb-12">
        <SectionHeader
          index="09"
          eyebrow="Lookbook"
          title="Fresh off"
          titleAccent="our floor."
          description="Scroll through recent braids, wigs, fades, silk presses, and colour looks styled right here in our branches."
          action={
            <Button to="/#booking" variant="indigo" showArrow>
              Book your look
            </Button>
          }
        />
      </div>

      <CurvedArchive items={LOOKBOOK_ITEMS} />
    </section>
  );
}
