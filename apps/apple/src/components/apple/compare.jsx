import { displayLink, liveLink, stackLayers } from '@portfolio/shared/projects';
import { Empty, SpecList } from './bits';
import { ExternalLink } from './links';

// The specs a compare column lists, in order, for the compare page and the home page teaser.
// Every value comes from projects.js; an empty one shows as a dash.
const layerRows = stackLayers.map((layer) => ({
    label: layer.label,
    render: (project) => <SpecList items={project.stack[layer.key]} />,
}));

const firstMetric = (project) => {
    const metric = project.metrics[0];
    return metric ? `${metric.value} ${metric.label}` : null;
};

export const compareRows = [
    { label: 'Platforms', render: (project) => <SpecList items={project.platforms} /> },
    { label: 'Role', render: (project) => project.role },
    { label: 'Built for', render: (project) => project.org },
    ...layerRows,
    { label: 'Key figure', render: (project) => firstMetric(project) ?? <Empty /> },
    {
        label: 'Live site',
        render: (project) => {
            const live = liveLink(project);
            return live ? <ExternalLink href={live}>{displayLink(live)}</ExternalLink> : <Empty />;
        },
    },
];

// The shorter set on the home page.
const pick = (labels) => labels.map((label) => compareRows.find((row) => row.label === label));
export const teaserRows = pick(['Platforms', 'Backend and data', 'Hosting', 'Payments']);
