import { profile } from '@portfolio/profile'
import { createFileRoute } from '@tanstack/react-router'
import { ClientPage } from '#/ClientPage'
import ratingCss from '#/rating/rating.css?url'
import { RatingPage } from '#/rating/RatingPage'

export const Route = createFileRoute('/rating')({
  head: () => ({ meta: [{ title: `${profile.nameEn} — Player Ratings` }], links: [{ rel: 'stylesheet', href: ratingCss }] }),
  component: () => <ClientPage><RatingPage /></ClientPage>,
})
