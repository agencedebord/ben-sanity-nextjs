export const LegalNoticeComponent = ({ contents }) => {
  return (
    <div className="mb-20 mt-32">
      <h1 className="mb-5 text-5xl font-bold">Legal notice</h1>
      <div>
        {contents.map((content, index: number) => (
          <div
            className={
              content.style === 'h1'
                ? 'mb-5 text-3xl font-bold'
                : content.style === 'h2'
                ? 'mb-5 text-2xl font-bold'
                : content.style === 'h3'
                ? 'text-1xl mb-5 font-bold'
                : ''
            }
            key={index}
          >
            {content.children.map((contentItem, index: number) => (
              <div key={index}>{contentItem.text}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
