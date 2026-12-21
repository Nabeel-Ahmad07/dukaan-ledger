import { redirect } from 'next/navigation'
import { HttpError, listNotes } from '@/lib/dal'

export default async function Notes() {
  const notes = await listNotes().catch((e) => {
    if (e instanceof HttpError) redirect('/login')
    throw e
  })
  return (
    <>
      <h1>Customer notes</h1>
      {notes.map((n) => (
        <div className="note" key={n.id}>
          <strong>{n.author}</strong>
          <p>{n.body}</p>
        </div>
      ))}
    </>
  )
}
