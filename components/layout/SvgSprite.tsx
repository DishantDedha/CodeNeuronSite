import { svgSprite } from '@/lib/generated/svg';

/** Hidden sprite with the logo strokes, lockup and icons, referenced elsewhere through <use href="#id">. */
export default function SvgSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: svgSprite }} />
    </svg>
  );
}
