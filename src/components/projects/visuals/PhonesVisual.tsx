import type { Screenshot } from '@/types'

/** Three real Mira screens, fanned so the report sits in front. */
export function PhonesVisual({ screenshots }: { screenshots: Screenshot[] }) {
  const pick = (name: string) => screenshots.find((shot) => shot.src.includes(name))
  const phones = [pick('home'), pick('result-en'), pick('result-my')]

  return (
    <div className="visual visual--phones">
      {phones.map(
        (phone, index) =>
          phone && (
            <img
              key={phone.src}
              src={phone.src}
              alt={phone.alt}
              width={phone.width}
              height={phone.height}
              loading="lazy"
              decoding="async"
              className={`phone phone--${index}`}
            />
          ),
      )}
    </div>
  )
}
