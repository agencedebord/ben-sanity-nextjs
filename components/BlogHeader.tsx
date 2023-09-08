import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import styles from './BlogHeader.module.css'

export default function BlogHeader({
  title,
  description,
  level,
  menuItems,
}: {
  title: string
  description?: any[]
  level: 1 | 2
  menuItems
}) {
  const Navigation = () => {
    console.log(menuItems[0]['pageNav'])
    return (
      <>
        <div className="group relative">
          <div className="-mx-3 block  px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
            Projects
          </div>
          <div className="invisible absolute group-hover:visible bg-white p-4 py-0 -left-3  border-t border-gray-200">
            {menuItems[0]['mainNav']?.map((item) => (
              <Link
                href={`/projects/${item.name}`}
                key={item._id}
                className="-mx-3 block px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50 border-b  border-gray-200"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        {menuItems[0]['pageNav']?.map((item) => (
          <Link
            href={`${
              item.slug?.current === 'cv'
                ? item?.file
                : '/' + item.slug?.current
            }`}
            key={item._id}
            target={item.slug?.current === 'cv' ? '_blank' : '_self'}
            className="-mx-3 block  px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
          >
            {item.title}
          </Link>
        ))}
      </>
    )
  }

  const [isOpen, setIsOpen] = useState(false)
  const handleOpen = () => {
    setIsOpen(!isOpen)
  }

  switch (level) {
    case 1:
      return (
        <header
          className="fixed top-0 left-0 z-20 p-2 container mx-auto md:px-16 px-5 bg-white border-b border-gray-200"
          style={{ minWidth: '100%' }}
        >
          <nav
            className="flex items-center justify-between w-full"
            aria-label="Global"
          >
            <div className="flex lg:flex-1">
              <Link href="/" className="">
                <span className="sr-only">Benjamin Morel</span>
                <div className="relative flex flex-col justify-center">
                  <h1 className="relativ z-10 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-tight md:leading-none text-center md:text-left">
                    Benjamin Morel
                  </h1>
                  <h2 className="uppercase tracking-widest text-gray-500">
                    Director of photography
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
              <div className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                <div className="flex items-center justify-between">
                  <Link href="/" className="-m-1.5 p-1.5">
                    <span className="sr-only">Benjamin Morel</span>
                    <div className="relative flex flex-col justify-center">
                      <h1 className="relativ z-10 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-tight md:leading-none text-center md:text-left">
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

    case 2:
      return (
        <header
          className="fixed top-0 left-0 z-20 p-2  container mx-auto md:px-16 px-5 bg-white border-b border-gray-200"
          style={{ minWidth: '100%' }}
        >
          <nav
            className="flex justify-between items-center w-full"
            aria-label="Global"
          >
            <div className="flex lg:flex-1">
              <Link href="/" className="">
                <span className="sr-only">Benjamin Morel</span>
                <div className="relative flex flex-col justify-center">
                  <h1 className="relativ z-10 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-tight md:leading-none md:text-left">
                    Benjamin Morel
                  </h1>
                  <h2 className="uppercase tracking-widest text-gray-500">
                    Director of photography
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
              <div className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                <div className="flex items-center justify-between">
                  <Link href="/" className="-m-1.5 p-1.5">
                    <span className="sr-only">Benjamin Morel</span>
                    <div className="relative flex flex-col justify-center">
                      <h1 className="relativ z-10 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-tight md:leading-none md:text-left">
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

    default:
      throw new Error(
        `Invalid level: ${
          JSON.stringify(level) || typeof level
        }, only 1 or 2 are allowed`,
      )
  }
}
