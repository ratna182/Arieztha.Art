const RANGKAP = ["#efdc97", "#efc1bd", "#fffdf8"];

const huruf = { fontFamily: "var(--font-caslon-text)" };

function Nota() {
  return (
    <>
      <text x="26" y="48" fontSize="19" style={huruf}>Nama Usaha Anda</text>
      <text x="26" y="66" fontSize="9.5">Alamat dan nomor telepon</text>
      <text x="274" y="48" fontSize="15" textAnchor="end" style={huruf}>Nota</text>
      <text x="274" y="66" fontSize="11" textAnchor="end" fill="#a3322c">No. 000123</text>
      <path d="M26 82h248M26 110h248M66 82v220M190 82v220M26 82v220h248V82" fill="none" stroke="#17304f" />
      <path d="M26 142h248M26 174h248M26 206h248M26 238h248M26 270h248" stroke="#17304f" strokeOpacity=".35" />
      <g fontSize="10" textAnchor="middle">
        <text x="46" y="100">Banyak</text>
        <text x="128" y="100">Nama barang</text>
        <text x="232" y="100">Jumlah</text>
      </g>
      <text x="182" y="326" fontSize="11" textAnchor="end">Total</text>
      <path d="M190 302v36h84v-36" fill="none" stroke="#17304f" />
      <text x="26" y="358" fontSize="10">Tanda terima</text>
      <path d="M26 390h84" stroke="#17304f" />
    </>
  );
}

function Kwitansi() {
  return (
    <>
      <path d="M0 0h58v216H0z" fill="#17304f" />
      <path d="M12 12h34v192H12z" fill="none" stroke="#dfb18f" />
      <text transform="translate(35 108) rotate(-90)" fontSize="17" textAnchor="middle" fill="#f0d3bf" style={huruf}>
        Nama Usaha Anda
      </text>
      <text x="80" y="38" fontSize="20" style={huruf}>Kwitansi</text>
      <text x="394" y="36" fontSize="11" textAnchor="end" fill="#a3322c">No. 000123</text>
      <g fontSize="10">
        <text x="80" y="70">Sudah terima dari</text>
        <text x="80" y="98">Uang sejumlah</text>
        <text x="80" y="126">Untuk pembayaran</text>
        <text x="306" y="158">Penerima</text>
      </g>
      <path d="M176 72h218M176 100h218M176 128h218M306 194h88" stroke="#17304f" strokeOpacity=".6" />
      <path d="M80 160h146v34H80z" fill="#17304f" fillOpacity=".08" stroke="#17304f" />
      <text x="92" y="183" fontSize="17" style={huruf}>Rp</text>
    </>
  );
}

/** Gambar rancangan nota atau kwitansi tiga rangkap. */
export default function KertasUsaha({ jenis }: { jenis: "nota" | "kwitansi" }) {
  const nota = jenis === "nota";
  const [w, t] = nota ? [300, 410] : [414, 216];
  return (
    <svg
      viewBox={nota ? "0 0 440 500" : "0 0 520 350"}
      role="img"
      aria-label={`Contoh rancangan ${jenis} tiga rangkap dengan nama usaha dan nomor seri`}
    >
      {RANGKAP.map((warna, i) => (
        <g
          key={warna}
          transform={`translate(${nota ? 220 : 260} ${nota ? 250 : 175}) rotate(${(2 - i) * 7 - 3}) translate(${-w / 2} ${-t / 2})`}
          fill="#17304f"
        >
          <rect width={w} height={t} fill={warna} />
          {i === 2 && (nota ? <Nota /> : <Kwitansi />)}
        </g>
      ))}
    </svg>
  );
}
