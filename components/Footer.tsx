import Link from 'next/link'

export const Footer = ({ menuItems, settings }) => {
  return (
    <footer className="my-5 flex justify-between items-center py-5 border-t border-gray-200">
      <div className="relative flex flex-col justify-center">
        <h1 className="relativ z-10 text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-tight md:leading-none">
          Benjamin Morel
        </h1>
        <h2 className="uppercase tracking-widest text-gray-500">
          Director of photography
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-end gap-4">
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
        <div className="grid gap-x-10">
          <Link
            className=" text-gray-700 underline text-right"
            href={`mailto:${settings?.email}`}
          >
            {settings?.email}
          </Link>
          <Link
            className=" text-gray-700 underline text-right"
            href={`https://www.google.fr/maps/place/Chau.+de+Bruxelles+416,+1190+Forest,+Belgique/@50.8224507,4.3296809,17z/data=!3m1!4b1!4m6!3m5!1s0x47c3c4472c59ce13:0x7221596c83e04ad7!8m2!3d50.8224507!4d4.3322558!16s%2Fg%2F11gfmmjv5f?entry=ttu`}
            target="_blank"
          >
            {settings?.address}
          </Link>
          <Link
            className=" text-gray-700 underline text-right"
            href={`tel:${settings?.phone}`}
          >
            {settings?.phone}
          </Link>
          <Link
            className=" text-gray-700 underline text-right"
            href={`tel:${settings?.phone2}`}
          >
            {settings?.phone2}
          </Link>
        </div>
      </div>
    </footer>
  )
}
