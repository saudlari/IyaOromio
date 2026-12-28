import { Link } from 'react-router-dom'

export default function InterviewButton() {
  return (
    <Link
      to="interview"
      className="inline-flex items-center gap-3 rounded-full bg-secondary text-secondary-content py-2 pl-2 pr-5"
    >
      <span className="grid place-items-center w-9 h-9 rounded-full bg-secondary-content text-secondary">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h6" />
        </svg>
      </span>
      <span className="font-semibold">Entrevista completa</span>
    </Link>
  )
}