'use client'

import { useParams } from 'next/navigation'
import FlyerLandingView from '../../../components/flyers/FlyerLandingView'

export default function FlyerPage() {
  const params = useParams()
  return <FlyerLandingView flyerId={params.id} />
}
