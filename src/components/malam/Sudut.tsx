import { UbinBintang } from "./SampulYasin";

/** Ornamen sudut bermotif bintang. `id` harus unik dalam satu halaman. */
export default function Sudut({ id, className }: { id: string; className: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <pattern id={id} width="50" height="50" patternUnits="userSpaceOnUse">
          <g transform="scale(1.389)">
            <UbinBintang warna="#c68d73" />
          </g>
        </pattern>
      </defs>
      <path
        d="M0 0H262A34 34 0 0 1 222 46 38 38 0 0 1 178 98 40 40 0 0 1 128 142 40 40 0 0 1 84 192 38 38 0 0 1 42 232 34 34 0 0 1 0 270Z"
        fill={`url(#${id})`}
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
