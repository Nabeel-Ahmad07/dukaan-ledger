import { store } from '@/lib/data'

export const dynamic = 'force-dynamic'

export default function Notes() {
  return (
    <>
      <h1>Customer notes</h1>
      {store.notes.map((n) => (
        <div className="note" key={n.id}>
          <strong>{n.author}</strong>
          <div dangerouslySetInnerHTML={{ __html: n.body }} />
        </div>
      ))}
    </>
  )
}
