"use client";

import Image from 'next/image'
import { cn } from '@/lib/utils'

interface Item {
  imageSrc: string
  caption: string
  tag: string
}

interface TransformationBentoGalleryProps {
  items?: Item[]
}

export default function TransformationBentoGallery({
  items = [
    { imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578069/site-images/fitness/11713858.jpg', caption: 'From stress to centered mornings', tag: 'Mindset' },
    { imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578074/site-images/fitness/10551484.jpg', caption: 'Core strength in 8 weeks', tag: 'Strength' },
    { imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578053/site-images/fitness/11075080.jpg', caption: 'Better posture and mobility', tag: 'Mobility' },
    { imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771578051/site-images/fitness/12250460.jpg', caption: 'Confidence through consistency', tag: 'Lifestyle' },
  ],
}: Partial<TransformationBentoGalleryProps>) {
  return (
    <div className="grid auto-rows-[220px] grid-cols-1 gap-4 md:grid-cols-4">
      {items.map((item, i) => (
        <div key={item.caption} className={cn('group relative overflow-hidden rounded-xl', i === 0 || i === 3 ? 'md:col-span-2' : 'md:col-span-1')}>
          <Image src={item.imageSrc} alt={item.caption} width={1200} height={800} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="inline-block bg-[#FF2E00] px-2 py-1 text-xs font-semibold uppercase text-white">{item.tag}</p>
            <p className="mt-2 text-sm text-white">{item.caption}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
