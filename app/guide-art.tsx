import type {Story} from './stories';

// Small game tiles stay at their original scale even inside a wide editorial card.
export function GuideArt({story, priority = false}: {story: Story; priority?: boolean}) {
  const covers = story.comparison;
  const type = covers ? 'pair' : story.image.endsWith('.svg') ? 'vector' : story.image.endsWith('.jpg') ? 'photo' : 'tile';
  return (
    <div className={'story-image guide-art art-' + type} data-guide={story.slug}>
      {covers ? covers.map(cover => (
        <img key={cover.src} src={cover.src} alt={cover.alt} width={245} height={178} loading="lazy" decoding="async"/>
      )) : (
        <img src={story.image} alt={story.alt} loading={priority ? 'eager' : 'lazy'} decoding="async"/>
      )}
    </div>
  );
}
