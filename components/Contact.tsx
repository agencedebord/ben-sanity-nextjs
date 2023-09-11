import { useForm, ValidationError } from '@formspree/react'
import Link from 'next/link'
import React from 'react'

import { Subtitle } from './Subtitle'
const ContactForm = ({ infos }) => {
  return (
    <div className=" mb-96">
      <div>
        <Subtitle text="Address" />
        <Link
          className=" text-gray-700 underline"
          href={`https://www.google.fr/maps/place/Chau.+de+Bruxelles+416,+1190+Forest,+Belgique/@50.8224507,4.3296809,17z/data=!3m1!4b1!4m6!3m5!1s0x47c3c4472c59ce13:0x7221596c83e04ad7!8m2!3d50.8224507!4d4.3322558!16s%2Fg%2F11gfmmjv5f?entry=ttu`}
          target="_blank"
        >
          {infos?.address}
        </Link>
      </div>
      <div className="mt-4">
        <Subtitle text="Email" />
        <Link
          className=" text-gray-700 underline"
          href={`mailto:${infos?.email}`}
        >
          {infos?.email}
        </Link>
      </div>
      <div className="mt-4">
        <Subtitle text="Phone" />
        <Link className=" text-gray-700 underline" href={`tel:${infos?.phone}`}>
          {infos?.phone}
        </Link>
      </div>
      <div className="mt-4">
        <Subtitle text="Phone 2" />
        <Link
          className=" text-gray-700 underline"
          href={`tel:${infos?.phone2}`}
        >
          {infos?.phone2}
        </Link>
      </div>
    </div>
  )
}

function Contact({ infos }) {
  return <ContactForm infos={infos} />
}
export default Contact
