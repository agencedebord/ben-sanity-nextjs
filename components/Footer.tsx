import Link from 'next/link'

export const Footer = ({ menuItems }) => {
  return (
    <footer className="my-5 flex justify-between items-center py-5 border-t border-gray-200">
      <div className="relative flex flex-col justify-center">
        <h1 className="relativ z-10 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-tight md:leading-none text-center md:text-left">
          Benjamin Morel
        </h1>
        <h2 className="uppercase tracking-widest text-gray-500">
          Director of photography
        </h2>
      </div>
      <div className="flex gap-4">
        {menuItems[0]['pageNav']?.map((item) => (
          <Link
            href={`/${item.slug?.current}`}
            key={item._id}
            className="-mx-3 block  px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
          >
            {item.title}
          </Link>
        ))}
      </div>
    </footer>
  )
}
