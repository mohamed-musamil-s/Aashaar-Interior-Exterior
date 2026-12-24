import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { benefits } from '@/content/home'
import { ClockWipe } from './ClockWipe'
import { GrowingHouse } from './GrowingHouse'
import { MaterialRing } from './MaterialRing'
import { PolishDoor } from './PolishDoor'

function Benefit({ id }: { id: keyof typeof benefits }) {
  const [title, text] = benefits[id]
  return (
    <div className="bf-text" data-rise>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

/** Each benefit is shown by something the visitor can do, and each has a layout of its own. */
export function Benefits() {
  return (
    <section className="bf">
      <div className="wrap bf-head">
        <SectionTag n={7}>Benefits of Professional Services</SectionTag>
        <RiseHeading before="The difference a" strong="professional makes" />
      </div>
      <div className="wrap bf-expertise">
        <PolishDoor />
        <Benefit id="expertise" />
      </div>
      <div className="bf-time ink">
        <div className="wrap">
          <Benefit id="time" />
          <ClockWipe />
        </div>
      </div>
      <div className="bf-resources">
        <Benefit id="resources" />
        <MaterialRing />
      </div>
      <div className="wrap bf-scale">
        <GrowingHouse>
          <Benefit id="scale" />
        </GrowingHouse>
      </div>
    </section>
  )
}
