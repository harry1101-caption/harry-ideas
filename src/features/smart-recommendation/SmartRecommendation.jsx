import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion'
import { Heart, RefreshCw, Star, Clock, MapPin, Sun, Moon, Sunrise, Sunset, Ticket, Package } from 'lucide-react'
import fastFoodGif from '../../assets/fast-food.gif'
import homeScreenImage from '../../assets/xanh_food.png'

const restaurants = [
  {
    name: 'Cơm Phủ Trứng/ Mì Xào - Quận 3',
    img_url:
      'https://huawei-food-cms.grab.com/compressed_webp/merchants/5-C7XZMENCCX5DVJ/hero/6235a443c98d42058eefc06d16fb054f_1769709789181146342.webp',
    rating: 4.5,
    duration: '23 phút',
    distance: '0.8 km',
    price: '45,000đ',
    voucher: '111,000đ',
    freeship: '11,000đ',
    tag: 'gần bạn · chưa thử lần nào',
  },
  {
    name: 'Xôi Dì Hoa',
    img_url:
      'https://huawei-food-cms.grab.com/compressed_webp/merchants/5-C74ZEA3DEY32BE/hero/927a9dd6-343c-4fa8-ac67-4e1664ee0b3d__store_cover__2026__04__09__01__55__05.webp',
    rating: 4.9,
    duration: '19 phút',
    distance: '0.4 km',
    price: '30,000đ',
    voucher: '55,000đ',
    freeship: '15,000đ',
    tag: 'siêu gần · được đánh giá cao',
  },
  {
    name: 'Cơm Gà Xối Mỡ - Quang Tâm',
    img_url:
      'https://huawei-food-cms.grab.com/compressed_webp/merchants/VNGFVN000001w3/hero/70d0b61edfb34abeaac6411219e21cc3_1668371983805101110.webp',
    rating: 4.8,
    duration: '20 phút',
    distance: '0.9 km',
    price: '50,000đ',
    voucher: '80,000đ',
    freeship: '11,000đ',
    tag: 'phổ biến · nhiều người yêu thích',
  },
]

function getBuoi() {
  const h = new Date().getHours()
  if (h >= 5 && h < 10) return { label: 'Buổi sáng', Icon: Sunrise }
  if (h >= 10 && h < 14) return { label: 'Buổi trưa', Icon: Sun }
  if (h >= 14 && h < 18) return { label: 'Buổi chiều', Icon: Sunset }
  return { label: 'Buổi tối', Icon: Moon }
}

function RecommendationCard({ restaurant, buoiLabel, exitX, onAccept, onNext }) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-160, 160], [-12, 12])

  const heartBg = useTransform(x, [-160, 0], ['#d4460c', '#ffffff'])
  const nextBg = useTransform(x, [0, 160], ['#ffffff', '#64748b'])
  const heartIconColor = useTransform(x, [-160, 0], ['#ffffff', '#94a3b8'])
  const nextIconColor = useTransform(x, [0, 160], ['#64748b', '#ffffff'])
  const heartScale = useTransform(x, [-160, 0], [1.4, 1])
  const nextScale = useTransform(x, [0, 160], [1, 1.4])
  const nextRotate = useTransform(x, [0, 160], [0, 180])

  function handleDragEnd(_, info) {
    if (info.offset.x < -80) onAccept()       // swipe left → accept (flies left)
    else if (info.offset.x > 80) onNext()     // swipe right → next (flies right)
  }

  return (
    <motion.div
      key={restaurant.name}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
      exit={{ opacity: 0, x: exitX, rotate: exitX > 0 ? 20 : -20, scale: 0.85 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.15}
      onDragEnd={handleDragEnd}
      style={{ x, rotate }}
      className="w-full overflow-hidden rounded-3xl bg-white shadow-2xl cursor-grab active:cursor-grabbing"
    >
      {/* Hero image */}
      <div className="relative h-52 w-full">
        <img
          src={restaurant.img_url}
          alt={restaurant.name}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.parentElement.classList.add('bg-slate-200')
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Rating badge — top right */}
        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
          <span className="text-xs font-semibold text-white">{restaurant.rating}</span>
        </div>

        {/* Bottom: name row, then price+meta row */}
        <div className="absolute bottom-0 left-0 right-0 px-2 py-3 flex flex-col gap-1">
          <div className="truncate text-base text-left font-bold leading-snug text-white drop-shadow">{restaurant.name}</div>
          <div className="flex items-center gap-2">
            <span className="text-xl flex-1 text-left font-extrabold text-white drop-shadow tracking-tight">{restaurant.price}</span>
            <div className="flex items-center gap-1 rounded-full bg-black/40 px-1.5 py-1 backdrop-blur-sm">
              <MapPin className="h-3 w-3 text-white/80" />
              <span className="text-xs text-white/90">{restaurant.distance}</span>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-black/40 px-1.5 py-1 backdrop-blur-sm">
              <Clock className="h-3 w-3 text-white/80" />
              <span className="text-xs text-white/90">{restaurant.duration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Context headline + deal chips */}
      <div className="px-4 pt-3 pb-2 flex flex-col gap-2">
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-100 px-2 py-1">
            <Ticket className="h-3 w-3 text-orange-500" />
            <span className="text-xs font-semibold text-orange-600">{restaurant.voucher}</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-100 px-2 py-1">
            <Package className="h-3 w-3 text-sky-500" />
            <span className="text-xs font-medium text-sky-600">Freeship {restaurant.freeship}</span>
          </div>
        </div>
        <p className="text-xs font-medium text-slate-500">💬 Xanh chọn món, chúc bạn ăn ngon!</p>
      </div>

      {/* Actions */}
      <div className="flex gap-4 px-4 pb-4 justify-center">
        <motion.button
          onClick={onAccept}
          style={{ background: heartBg }}
          className="flex h-14 w-14 items-center justify-center rounded-full shadow-sm active:scale-95 transition-transform ring-1 ring-slate-100"
        >
          <motion.span style={{ color: heartIconColor, scale: heartScale }} className="flex">
            <Heart className="h-6 w-6 fill-current stroke-current" />
          </motion.span>
        </motion.button>
        <motion.button
          onClick={onNext}
          style={{ background: nextBg }}
          className="flex h-14 w-14 items-center justify-center rounded-full shadow-sm active:scale-95 transition-transform ring-1 ring-slate-100"
        >
          <motion.span style={{ color: nextIconColor, scale: nextScale, rotate: nextRotate }} className="flex">
            <RefreshCw className="h-6 w-6" />
          </motion.span>
        </motion.button>
      </div>
    </motion.div>
  )
}

function SmartRecommendation() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [exitX, setExitX] = useState(0)
  const buoi = getBuoi()

  const current = restaurants[index % restaurants.length]

  function handleNext() {
    setExitX(400)
    setIndex((i) => i + 1)
  }

  function handleAccept() {
    setExitX(-400)
    setOpen(false)
    setIndex(0)
  }

  return (
    <main className="relative min-h-screen w-full max-w-[375px] min-w-0 mx-auto grid place-items-center bg-[#f8fafc]">
      <img
        src={homeScreenImage}
        alt="Home screen preview"
        className="w-full object-contain shadow-[0_24px_80px_rgba(15,23,42,0.08)]"
      />

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 z-10 bg-black/40"
          />
        )}
      </AnimatePresence>

      {/* Bottom sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="absolute bottom-[80px] left-4 right-4 z-20"
          >
            {/* Headline + chips above card */}
            <div className="mb-3 px-1 items-center justify-center flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-1.5">
                  <buoi.Icon className="h-3.5 w-3.5 text-white" />
                  <span className="text-xs font-medium text-white">{buoi.label}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-1.5">
                  <Sun className="h-3.5 w-3.5 text-white" />
                  <span className="text-xs font-medium text-white">Nắng</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-white" />
                  <span className="text-xs font-medium text-white">Quận 3</span>
                </div>
              </div>
            </div>

            {/* Card stack */}
            <div className="relative pb-5">
              {/* Peek card 2 — furthest back */}
              <motion.div
                key={`peek2-${index}`}
                className="absolute inset-0 rounded-3xl bg-white shadow-md pointer-events-none"
                style={{ zIndex: 1 }}
                animate={{ scale: 0.90, y: 20 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              />
              {/* Peek card 1 — middle */}
              <motion.div
                key={`peek1-${index}`}
                className="absolute inset-0 rounded-3xl bg-white shadow-lg pointer-events-none"
                style={{ zIndex: 2 }}
                animate={{ scale: 0.95, y: 10 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              />
              {/* Active card */}
              <div className="relative" style={{ zIndex: 3 }}>
                <AnimatePresence mode="wait">
                  <RecommendationCard
                    key={index}
                    restaurant={current}
                    buoiLabel={buoi.label}
                    exitX={exitX}
                    onAccept={handleAccept}
                    onNext={handleNext}
                  />
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <div className="absolute right-2 bottom-[120px] inline-flex items-center justify-center">
        {!open && (
          <div className="absolute bottom-full left-[-20%] mb-2 inline-flex -translate-x-1/2 flex-col whitespace-nowrap">
            <div className="rounded-full bg-gradient-to-r from-slate-800 via-slate-900 to-slate-950 px-3 py-1 text-center text-xs font-medium text-white shadow-lg ring-1 ring-white/10">
              Hôm nay ăn gì?
            </div>
            <div className="flex justify-end pr-3">
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] border-t-slate-950" />
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => { setOpen((v) => !v); setIndex(0) }}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-white"
          aria-label="Fast food action"
        >
          <img src={fastFoodGif} alt="Fast food" className="h-12 w-12 rounded-full object-cover" />
        </button>
      </div>
    </main>
  )
}

export default SmartRecommendation
