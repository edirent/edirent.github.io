import { Publication, PublicationStatus } from '@/types/publication';

const statusLabels: Record<PublicationStatus, string> = {
    published: 'Published',
    accepted: 'Accepted',
    'under-review': 'Under Review',
    submitted: 'Submitted work',
    'in-preparation': 'In Preparation',
    draft: 'Draft',
    preprint: 'Preprint',
};

export default function PublicationMetadata({ publication }: { publication: Publication }) {
    const { affiliation, conference, journal, status, targetVenue, venue, year } = publication;
    const venueLabel = targetVenue
        ? [year, targetVenue].filter(Boolean).join(' · ')
        : venue || [journal || conference, year].filter(Boolean).join(' ');

    return (
        <div className="mb-3 text-sm text-neutral-600 dark:text-neutral-400">
            {affiliation && <p className="mb-1">{affiliation}</p>}
            <p>
                <span className="font-medium text-neutral-800 dark:text-neutral-300">{venueLabel}</span>
                {status && (
                    <>
                        <span aria-hidden="true"> · </span>
                        <span>{statusLabels[status]}</span>
                    </>
                )}
            </p>
        </div>
    );
}
