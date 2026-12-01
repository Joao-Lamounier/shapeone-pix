// Pix copia e cola (BR Code estático) a partir do valor.
// Mesma lógica do scripts/pix.py do cobranca-shapeone: campos TLV + CRC16.
(function (raiz) {
  const CHAVE = "+5537999082607";
  const NOME = "JOAO F S LAMOUNIER";
  const CIDADE = "CAMACHO";
  const DESCRICAO = "Pagamento mensalidade ShapeOne";
  const TXID = "***";

  const campo = (id, valor) => id + String(valor.length).padStart(2, "0") + valor;

  // CRC16-CCITT-FALSE (polinômio 0x1021, início 0xFFFF), como pede o padrão do Pix.
  function crc16(dados) {
    let crc = 0xFFFF;
    for (const byte of new TextEncoder().encode(dados)) {
      crc ^= byte << 8;
      for (let i = 0; i < 8; i++) {
        crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
        crc &= 0xFFFF;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  // valor no formato "110.00"
  function brCode(valor) {
    const conta = campo("00", "br.gov.bcb.pix") + campo("01", CHAVE) + campo("02", DESCRICAO);
    const codigo = campo("00", "01") + campo("01", "11") + campo("26", conta)
      + campo("52", "0000") + campo("53", "986") + campo("54", valor)
      + campo("58", "BR") + campo("59", NOME) + campo("60", CIDADE)
      + campo("62", campo("05", TXID)) + "6304";
    return codigo + crc16(codigo);
  }

  const api = { brCode, crc16, NOME };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Pix = api;
})(this);
