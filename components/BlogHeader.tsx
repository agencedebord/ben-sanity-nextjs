import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'

import { useInView } from 'framer-motion'
import styles from './BlogHeader.module.css'

export default function BlogHeader({
  settings,
  level,
  menuItems,
}: {
  settings
  level: 1 | 2
  menuItems
}) {
  const Navigation = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
      <>
        <div className="group relative flex flex-col gap-x-12 lg:flex-row">
          {menuItems[0]['mainNav']?.map((item, index: number) => (
            <Link
              href={`/projects/${item.name}`}
              key={item._id}
              style={{
                opacity: isInView ? 1 : 0,
                transition: `all 0.9s linear ${1 + index * 0.2}s`,
              }}
              ref={ref}
              className="-mx-3 block cursor-pointer px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
            >
              {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
            </Link>
          ))}
        </div>

        {menuItems[0]['pageNav']?.map((item, index: number) => (
          <Link
            href={`${
              item.slug?.current === 'cv'
                ? '/CV_MOREL_Benjamin.pdf'
                : '/' + item.slug?.current
            }`}
            style={{
              opacity: isInView ? 1 : 0,
              transition: `all 0.9s linear ${1.6 + index * 0.2}s`,
            }}
            ref={ref}
            key={item._id}
            target={item.slug?.current === 'cv' ? '_blank' : '_self'}
            className="-mx-3 block  cursor-pointer px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
          >
            {item.title}
          </Link>
        ))}
      </>
    )
  }

  const HeaderComponent = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })
    return (
      <header
        style={{
          opacity: isInView ? 1 : 0,
          transition: 'all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 1s',
        }}
        ref={ref}
        className="fixed left-1/2 top-0 z-20 mx-auto min-w-full -translate-x-1/2 bg-white p-2 px-5 xl:max-w-screen-2xl"
      >
        <nav
          className="flex w-full items-center justify-between"
          aria-label="Global"
        >
          <div className="flex lg:flex-1">
            <Link href="/" className="">
              <span className="sr-only">{settings.site_title}</span>
              <div className="relative flex flex-col justify-center">
                <h1 className="relativ z-10 text-2xl font-extrabold leading-tight tracking-tighter md:text-3xl md:leading-none lg:text-4xl">
                  {settings.site_title}
                </h1>
                <h2 className="uppercase tracking-widest text-gray-500">
                  {settings.site_subtitle}
                </h2>
              </div>
            </Link>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={handleOpen}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12 ">
            <Navigation />
          </div>
        </nav>
        {isOpen && (
          <div className="lg:hidden" role="dialog" aria-modal="true">
            <div className="fixed inset-0 z-10"></div>
            <div className="fixed right-0 top-0 z-10 h-screen w-screen overflow-y-auto bg-white px-6 py-6 sm:ring-1 sm:ring-gray-900/10">
              <div className="flex items-center justify-between">
                <Link href="/" className="-m-1.5 p-1.5">
                  <span className="sr-only">Benjamin Morel</span>
                  <div className="relative flex flex-col justify-center">
                    <h1 className="relativ z-10 text-2xl font-extrabold leading-tight tracking-tighter md:text-3xl md:leading-none lg:text-4xl">
                      Benjamin Morel
                    </h1>
                    <h2 className="uppercase tracking-widest text-gray-500">
                      Director of photography
                    </h2>
                  </div>
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-gray-700"
                  onClick={handleOpen}
                >
                  <span className="sr-only">Close menu</span>
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10">
                  <div className="space-y-2 py-6">
                    <Navigation />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    )
  }

  const [isOpen, setIsOpen] = useState(false)
  const handleOpen = () => {
    setIsOpen(!isOpen)
  }

  switch (level) {
    case 1:
      return <HeaderComponent />

    case 2:
      return <HeaderComponent />

    default:
      throw new Error(
        `Invalid level: ${
          JSON.stringify(level) || typeof level
        }, only 1 or 2 are allowed`,
      )
  }
}
