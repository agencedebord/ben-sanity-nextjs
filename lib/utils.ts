
import { useEffect, useState } from 'react'
import { useDocumentOperation } from 'sanity'

export const AutoGenerateSlug = (props) => {
  const { patch, publish } = useDocumentOperation(props.id, props.type)
  return {
    label: props.draft ? 'Mettre à jour' : 'Publier',
    disabled: publish.disabled === 'ALREADY_PUBLISHED',
    onHandle: () => {
      const { title } = props.draft == null ? props.published : props.draft

      const slug = title.toLowerCase().replace(/\s+/g, '-').slice(0, 200)
      patch.execute([{ set: { slug: slug } }])

      publish.execute()

      props.onComplete()
    },
  }
} 
  