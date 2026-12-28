import { Link, useParams } from 'react-router-dom'
import { WOMEN_MARKERS } from '../../data/women'
import Interview from '../../components/Interview'

export default function InterviewPage() {
  const { id } = useParams()

  const woman = WOMEN_MARKERS.find(w => w.id === id)

  if (!woman?.interview) {
    return <p className="p-8">Interview not found.</p>
  }

  return (
    <main className="px-4 py-8">
      <Link
        to=".."
        relative="path"
        className="btn btn-primary mb-8"
      >
        Voltar ao perfil
      </Link>

      <Interview
        text={woman.interview}
        images={woman.gallery || []}
      />
    </main>
  )
}
