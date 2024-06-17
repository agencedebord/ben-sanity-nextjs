import Link from 'next/link'
import React from 'react'

import { Subtitle } from './Subtitle'
const ContactForm = ({ infos }) => {
  const { vimeo_url, phone2, phone, email, address, imbd, file } = infos
  const commonClasses = 'bg-slate-50 rounded-lg p-4'
  return (
    <div className="mx-2 mb-96 mt-32 grid gap-5 md:grid-cols-2">
      {address && (
        <div className={`${commonClasses}`}>
          <Subtitle text="Address" />
          <Link
            className="text-gray-700 underline"
            href={`https://www.google.fr/maps/place/Chau.+de+Bruxelles+416,+1190+Forest,+Belgique/@50.8224507,4.3296809,17z/data=!3m1!4b1!4m6!3m5!1s0x47c3c4472c59ce13:0x7221596c83e04ad7!8m2!3d50.8224507!4d4.3322558!16s%2Fg%2F11gfmmjv5f?entry=ttu`}
            target="_blank"
          >
            {address}
          </Link>
        </div>
      )}
      {email && (
        <div className={`${commonClasses}`}>
          <Subtitle text="Email" />
          <Link className="text-gray-700 underline" href={`mailto:${email}`}>
            {email}
          </Link>
        </div>
      )}
      {phone && (
        <div className={`${commonClasses}`}>
          <Subtitle text="GSM Belgique" />
          <Link className="text-gray-700 underline" href={`tel:${phone}`}>
            {phone}
          </Link>
        </div>
      )}
      {phone2 && (
        <div className={`${commonClasses}`}>
          <Subtitle text="GSM Français" />
          <Link className="text-gray-700 underline" href={`tel:${phone2}`}>
            {phone2}
          </Link>
        </div>
      )}
      {vimeo_url && (
        <div className={`${commonClasses}`}>
          <Subtitle text="Vimeo" />
          <Link
            target="_blank"
            className="text-blue-600 underline"
            href={vimeo_url}
          >
            {vimeo_url}
          </Link>
        </div>
      )}
      {imbd && (
        <div className={`${commonClasses}`}>
          <Subtitle text="IMBD" />
          <Link target="_blank" className="text-blue-600 underline" href={imbd}>
            {imbd}
          </Link>
        </div>
      )}
      {file && (
        <div className={`${commonClasses}`}>
          <Subtitle text="CV" />
          <Link className="text-blue-600 underline" href={file} target="_blank">
            Télécharger le CV
          </Link>
        </div>
      )}
    </div>
  )
}

function Contact({ infos }) {
  return <ContactForm infos={infos} />
}
export default Contact
